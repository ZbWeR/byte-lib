/**
 * Pure helpers for the static ⌘K full-text index.
 * Used by the build script, unit tests, and (via thin TS wrappers) the client.
 */

const FULLWIDTH_SPACE = "\u3000"

/** Match quality tiers — higher wins. */
export const MATCH_TITLE = "title"
export const MATCH_HEADING = "heading"
export const MATCH_DESC = "desc"
export const MATCH_BODY = "body"

const SCORE = {
  [MATCH_TITLE]: 1000,
  [MATCH_HEADING]: 700,
  [MATCH_DESC]: 450,
  [MATCH_BODY]: 120,
}

/**
 * Strip Markdown noise into searchable plain text.
 */
export function markdownToPlain(markdown) {
  if (!markdown) return ""
  return String(markdown)
    .replace(/^(```|~~~)[^\n]*\n[\s\S]*?\n\1[ \t]*$/gm, " ")
    .replace(/!\[[^\]]*]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .replace(/[*_`~|]/g, "")
    .replace(/\\([\\`*_{}[\]()#+.!|-])/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * Normalize query / haystack for case-insensitive CJK + Latin matching.
 */
export function normalizeSearchText(text) {
  return String(text ?? "")
    .normalize("NFKC")
    .replaceAll(FULLWIDTH_SPACE, " ")
    .toLowerCase()
    .trim()
}

/**
 * Split a query into AND-tokens. Whitespace separates terms; Chinese phrases
 * without spaces stay as one token (e.g. `三次握手`, `TCP 拥塞控制` → 2 tokens).
 */
export function tokenizeQuery(query) {
  return normalizeSearchText(query)
    .split(/\s+/)
    .filter(Boolean)
}

/**
 * Parse ATX markdown into ordered sections { heading, bodyMarkdown }.
 * Content before the first heading becomes a preamble section with empty heading.
 */
export function splitMarkdownSections(markdown) {
  const lines = String(markdown ?? "").replace(/\r\n?/g, "\n").split("\n")
  const sections = []
  let heading = ""
  let bodyLines = []

  const flush = () => {
    const bodyMarkdown = bodyLines.join("\n").trim()
    if (!heading && !bodyMarkdown) return
    sections.push({ heading, bodyMarkdown })
  }

  for (const line of lines) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line)
    if (match) {
      flush()
      heading = match[2]
        .replace(/\s+#+\s*$/, "")
        .replace(/[*_`]/g, "")
        .replace(/\s+/g, " ")
        .trim()
      bodyLines = []
      continue
    }
    bodyLines.push(line)
  }
  flush()
  return sections
}

/**
 * Build one compact index document from metadata + markdown body.
 * @param {{ id: string, title: string, collegeSlug: string, collegeName?: string, description?: string, body: string, maxSectionChars?: number }} input
 */
export function buildIndexDocument(input) {
  const maxSectionChars = input.maxSectionChars ?? 12_000
  const sections = splitMarkdownSections(input.body).map((section) => {
    let body = markdownToPlain(section.bodyMarkdown)
    if (body.length > maxSectionChars) {
      body = body.slice(0, maxSectionChars)
    }
    return {
      h: section.heading,
      b: body,
    }
  })

  // Drop empty preamble with nothing useful.
  const cleaned = sections.filter((s) => s.h || s.b)

  return {
    id: input.id,
    t: input.title,
    c: input.collegeSlug,
    cn: input.collegeName ?? "",
    d: (input.description ?? "").trim(),
    s: cleaned,
  }
}

/**
 * Assemble the top-level index object (deterministic: sorted by id).
 */
export function buildSearchIndex(documents) {
  const docs = [...documents].sort((a, b) => a.id.localeCompare(b.id))
  return {
    v: 1,
    docCount: docs.length,
    docs,
  }
}

function hayIncludesAll(haystack, tokens) {
  if (tokens.length === 0) return true
  const hay = normalizeSearchText(haystack)
  return tokens.every((token) => hay.includes(token))
}

function firstMatchIndex(haystack, tokens) {
  const hay = normalizeSearchText(haystack)
  let best = -1
  for (const token of tokens) {
    const idx = hay.indexOf(token)
    if (idx === -1) continue
    if (best === -1 || idx < best) best = idx
  }
  return best
}

/**
 * Extract a ~60–100 char window around the earliest token match and mark hits.
 * Returns { snippet, html } where html wraps matches in <mark>.
 */
export function extractHighlightedSnippet(text, query, options = {}) {
  const radius = options.radius ?? 40
  const tokens = tokenizeQuery(query)
  // Normalize for stable CJK matching; length stays aligned for typical notes.
  const raw = normalizeSearchText(String(text ?? "").replace(/\s+/g, " "))
  if (!raw || tokens.length === 0) {
    const slice = raw.slice(0, 100)
    return { snippet: slice, html: escapeHtml(slice) }
  }

  const start = firstMatchIndex(raw, tokens)
  if (start < 0) {
    const slice = raw.slice(0, 100)
    return { snippet: slice, html: escapeHtml(slice) }
  }

  const matchLen = tokens.reduce((best, token) => {
    const idx = raw.indexOf(token, start)
    if (idx === start) return Math.max(best, token.length)
    return best
  }, tokens[0]?.length ?? 1)

  let from = Math.max(0, start - radius)
  let to = Math.min(raw.length, start + matchLen + radius)

  // Prefer a ~90 char window for readable context.
  const target = 90
  if (to - from < target) {
    const extra = target - (to - from)
    from = Math.max(0, from - Math.floor(extra / 2))
    to = Math.min(raw.length, to + Math.ceil(extra / 2))
  }

  // Snap to nearby whitespace when not at edges (avoid mid-Latin cuts).
  if (from > 0) {
    const space = raw.lastIndexOf(" ", from + 8)
    if (space > from - 12 && space > 0) from = space + 1
  }
  if (to < raw.length) {
    const space = raw.indexOf(" ", Math.max(from, to - 8))
    if (space !== -1 && space < to + 12) to = space
  }

  let snippet = raw.slice(from, to).trim()
  if (from > 0) snippet = `…${snippet}`
  if (to < raw.length) snippet = `${snippet}…`

  return {
    snippet,
    html: highlightHtml(snippet, tokens),
  }
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

/**
 * Wrap every token occurrence in <mark> (case-insensitive, NFKC).
 */
export function highlightHtml(text, queryOrTokens) {
  const tokens = Array.isArray(queryOrTokens)
    ? queryOrTokens
    : tokenizeQuery(queryOrTokens)
  if (!text || tokens.length === 0) return escapeHtml(text)

  // Build a case-insensitive regex over escaped tokens, longest first.
  const unique = [...new Set(tokens)].sort((a, b) => b.length - a.length)
  const pattern = unique.map(escapeRegExp).join("|")
  if (!pattern) return escapeHtml(text)

  const re = new RegExp(`(${pattern})`, "gi")
  const parts = String(text).split(re)
  return parts
    .map((part, index) => {
      if (index % 2 === 1) {
        return `<mark>${escapeHtml(part)}</mark>`
      }
      return escapeHtml(part)
    })
    .join("")
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Score a single index doc against tokens. Returns null when no match.
 */
export function scoreIndexDocument(doc, tokens, options = {}) {
  const maxSections = options.maxSections ?? 2
  if (tokens.length === 0) return null

  const title = doc.t ?? ""
  const desc = doc.d ?? ""
  const titleHit = hayIncludesAll(title, tokens)
  const descHit = hayIncludesAll(desc, tokens)

  /** @type {{ heading: string, body: string, score: number, kind: string }[]} */
  const sectionHits = []

  for (const section of doc.s ?? []) {
    const heading = section.h ?? ""
    const body = section.b ?? ""
    const headingHit = heading && hayIncludesAll(heading, tokens)
    const bodyHit = body && hayIncludesAll(body, tokens)
    if (!headingHit && !bodyHit) continue

    const kind = headingHit ? MATCH_HEADING : MATCH_BODY
    let score = SCORE[kind]
    // Prefer denser / earlier matches lightly.
    if (headingHit && bodyHit) score += 40
    if (headingHit) {
      const h = normalizeSearchText(heading)
      if (tokens.some((t) => h === t)) score += 80
    }
    sectionHits.push({ heading, body, score, kind })
  }

  if (!titleHit && !descHit && sectionHits.length === 0) {
    return null
  }

  sectionHits.sort((a, b) => b.score - a.score)
  const topSections = sectionHits.slice(0, maxSections)

  let kind = MATCH_BODY
  let score = 0
  if (titleHit) {
    kind = MATCH_TITLE
    score = SCORE[MATCH_TITLE]
    const t = normalizeSearchText(title)
    if (tokens.some((token) => t === token || t.includes(token))) {
      // Stronger when the whole query (joined) sits in the title.
      const joined = tokens.join("")
      if (t.includes(normalizeSearchText(tokens.join(" "))) || t.includes(joined)) {
        score += 120
      }
    }
  } else if (topSections[0]?.kind === MATCH_HEADING) {
    kind = MATCH_HEADING
    score = topSections[0].score
  } else if (descHit) {
    kind = MATCH_DESC
    score = SCORE[MATCH_DESC]
  } else if (topSections[0]) {
    kind = MATCH_BODY
    score = topSections[0].score
  }

  // Small boost for additional section hits / description.
  score += Math.min(60, Math.max(0, sectionHits.length - 1) * 15)
  if (descHit && kind !== MATCH_DESC) score += 25

  const primary = topSections[0]
  let snippetSource = ""
  let matchedSection = ""
  if (kind === MATCH_TITLE) {
    snippetSource = title
    matchedSection = ""
  } else if (kind === MATCH_DESC) {
    snippetSource = desc
    matchedSection = ""
  } else if (primary) {
    matchedSection = primary.heading
    snippetSource =
      primary.kind === MATCH_HEADING && !hayIncludesAll(primary.body, tokens)
        ? primary.heading
        : primary.body || primary.heading
  }

  const { snippet, html } = extractHighlightedSnippet(snippetSource, tokens.join(" "))

  return {
    id: doc.id,
    title,
    collegeSlug: doc.c ?? "",
    collegeName: doc.cn ?? "",
    description: desc,
    kind,
    score,
    matchedSection,
    snippet,
    snippetHtml: html,
    sections: topSections.map((s) => ({
      heading: s.heading,
      kind: s.kind,
    })),
  }
}

/**
 * Full-text search over a built index. Returns ranked hits (one per doc).
 */
export function searchIndex(index, query, options = {}) {
  const limit = options.limit ?? 40
  const tokens = tokenizeQuery(query)
  if (tokens.length === 0) return []

  const hits = []
  for (const doc of index?.docs ?? []) {
    const hit = scoreIndexDocument(doc, tokens, options)
    if (hit) hits.push(hit)
  }

  hits.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return a.title.localeCompare(b.title, "zh")
  })

  return hits.slice(0, limit)
}

/**
 * Strip YAML frontmatter (same rules as backups.ts parseSimpleFrontmatter).
 */
export function stripFrontmatter(source) {
  const text = String(source ?? "").replace(/^\uFEFF/, "")
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    return text
  }
  const end = text.indexOf("\n---", 4)
  if (end === -1) return text
  let body = text.slice(end + 4)
  if (body.startsWith("\n")) body = body.slice(1)
  return body
}

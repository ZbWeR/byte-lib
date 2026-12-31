/**
 * Downgrade Feishu docs_ai Markdown (with proprietary XML tags) to
 * readable, git-friendly standard Markdown.
 *
 * Pure-text only: keeps https://feishu.cn/file/<token> links and
 * attachment references as-is. Does not download media.
 */

const PLACEHOLDER_PREFIX = "\uE000FEISHU_PROTECT_"
const PLACEHOLDER_SUFFIX = "\uE001"

/** Full-width ideographic space often left by Word/PPT paste. */
const FULLWIDTH_SPACE = "\u3000"

/**
 * Protect regions that must not be rewritten (fenced code, display math).
 * @param {string} text
 * @returns {{ text: string, slots: string[] }}
 */
function protectRegions(text) {
  const slots = []
  const stash = (match) => {
    const index = slots.length
    slots.push(match)
    return `${PLACEHOLDER_PREFIX}${index}${PLACEHOLDER_SUFFIX}`
  }

  let out = text
  // Fenced code blocks (``` or ~~~), optional language tag.
  out = out.replace(/^(```|~~~)[^\n]*\n[\s\S]*?\n\1[ \t]*$/gm, stash)
  // Display math $$...$$ (multiline) and \[...\].
  out = out.replace(/\$\$[\s\S]*?\$\$/g, stash)
  out = out.replace(/\\\[[\s\S]*?\\\]/g, stash)
  // Inline math $...$ (no newlines) and \(...\).
  out = out.replace(/(?<!\$)\$(?!\$)((?:\\.|[^$\n])+)\$(?!\$)/g, stash)
  out = out.replace(/\\\([\s\S]*?\\\)/g, stash)
  // HTML tables with optional merged cells — leave markup intact.
  out = out.replace(/<table\b[\s\S]*?<\/table>/gi, stash)

  return { text: out, slots }
}

/**
 * @param {string} text
 * @param {string[]} slots
 */
function restoreRegions(text, slots) {
  return text.replace(
    new RegExp(`${PLACEHOLDER_PREFIX}(\\d+)${PLACEHOLDER_SUFFIX}`, "g"),
    (_, index) => slots[Number(index)] ?? ""
  )
}

/**
 * Decode a handful of common XML/HTML entities in tag attributes / text.
 * @param {string} value
 */
function decodeEntities(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
}

/**
 * @param {string} attrs
 * @returns {Record<string, string>}
 */
function parseAttrs(attrs) {
  /** @type {Record<string, string>} */
  const out = {}
  const re = /([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g
  let match
  while ((match = re.exec(attrs))) {
    out[match[1]] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "")
  }
  return out
}

/**
 * Quote each non-empty line as a Markdown blockquote.
 * @param {string} body
 * @param {string} [prefix]
 */
function asBlockquote(body, prefix = "") {
  const lines = body.replace(/^\n+|\n+$/g, "").split("\n")
  if (lines.length === 0 || (lines.length === 1 && lines[0] === "")) {
    return prefix ? `> ${prefix}` : ""
  }
  return lines
    .map((line, index) => {
      if (index === 0 && prefix) {
        const rest = line.trimStart()
        return rest ? `> ${prefix} ${rest}` : `> ${prefix}`
      }
      return line.trim() === "" ? ">" : `> ${line}`
    })
    .join("\n")
}

/**
 * Recursively rewrite one Feishu XML-ish tag occurrence.
 * Processes innermost tags first by repeated passes.
 * @param {string} text
 */
function rewriteTags(text) {
  let previous
  let current = text
  let guard = 0

  do {
    previous = current
    current = current.replace(
      /<([a-zA-Z][\w:-]*)(\s[^>]*)?>([\s\S]*?)<\/\1\s*>/g,
      (full, tagName, rawAttrs = "", inner) => {
        const name = String(tagName).toLowerCase()
        const attrs = parseAttrs(rawAttrs)
        const body = rewriteTags(inner)

        switch (name) {
          case "title": {
            const title = body.replace(/\s+/g, " ").trim()
            return title ? `# ${title}\n\n` : ""
          }
          case "callout": {
            const emoji = attrs.emoji || attrs.icon || "💡"
            return `\n${asBlockquote(body.trim(), emoji)}\n\n`
          }
          case "grid": {
            // Columns become sequential sections separated by blank lines.
            return `\n${body.trim()}\n\n`
          }
          case "column": {
            const width = attrs.width ? `（${attrs.width}%）` : ""
            const trimmed = body.trim()
            if (!trimmed) return ""
            // Mild heading only when the column itself has no leading heading.
            if (/^#{1,6}\s/m.test(trimmed) || !width) {
              return `\n${trimmed}\n\n`
            }
            return `\n**栏${width}**\n\n${trimmed}\n\n`
          }
          case "source": {
            const trimmed = body.trim()
            return trimmed ? `\n\n—— ${trimmed}\n\n` : ""
          }
          case "cite": {
            const trimmed = body.trim()
            return trimmed ? `（${trimmed}）` : ""
          }
          case "text":
          case "div":
          case "span":
          case "p":
          case "view":
          case "block":
            return body
          default: {
            // Unknown Feishu wrappers: keep inner content, drop the shell.
            return body
          }
        }
      }
    )

    // Self-closing / void-ish Feishu tags.
    current = current.replace(
      /<(br|hr)\s*\/?>/gi,
      (_, tag) => (String(tag).toLowerCase() === "hr" ? "\n\n---\n\n" : "\n")
    )
    current = current.replace(/<[a-zA-Z][\w:-]*(\s[^>]*)?\/>/g, "")

    guard += 1
  } while (current !== previous && guard < 32)

  return current
}

/**
 * True for Markdown list item lines (unordered / ordered), including nested.
 * @param {string} line
 */
export function isListItemLine(line) {
  return /^\s*(?:[-*+]|\d+[.)])\s+/.test(line)
}

/**
 * True for blockquote lines.
 * @param {string} line
 */
export function isBlockquoteLine(line) {
  return /^\s*>/.test(line)
}

/**
 * Strip accidental leading whitespace on prose lines so Word/PPT-pasted
 * Chinese paragraphs are not rendered as indented code blocks.
 *
 * Preserves: fenced code (caller should protect), nested list indentation,
 * and blockquotes. Targets 4+ ASCII spaces and/or leading full-width spaces.
 *
 * @param {string} text
 */
export function stripAccidentalProseIndent(text) {
  const lines = String(text).split("\n")
  return lines
    .map((line) => {
      if (!line) return line
      if (isListItemLine(line) || isBlockquoteLine(line)) return line

      const hasFullwidthLead = line.startsWith(FULLWIDTH_SPACE)
      const asciiIndent = /^ */.exec(line)?.[0].length ?? 0
      if (!hasFullwidthLead && asciiIndent < 4) return line

      // Drop leading ASCII + full-width spaces only (keep tabs out of scope).
      return line.replace(/^[ \u3000]+/, "")
    })
    .join("\n")
}

/**
 * Remove blank lines that only sit between adjacent list items.
 * Keeps blank lines that separate lists from surrounding prose / headings.
 * @param {string} text
 */
export function tightenLooseLists(text) {
  const lines = String(text).split("\n")
  /** @type {string[]} */
  const out = []

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    if (line === "" && out.length > 0 && isListItemLine(out[out.length - 1])) {
      let j = i
      while (j < lines.length && lines[j] === "") j += 1
      if (j < lines.length && isListItemLine(lines[j])) {
        // Skip the blank gap; next iteration starts at the following list item.
        i = j - 1
        continue
      }
    }
    out.push(line)
  }

  return out.join("\n")
}

/**
 * Count Markdown image embeds (`![...](...)`), typically Feishu file URLs.
 * @param {string} markdown
 */
export function countMarkdownImages(markdown) {
  const matches = String(markdown).match(/!\[[^\]]*]\([^)]+\)/g)
  return matches ? matches.length : 0
}

/**
 * Count images that point at feishu.cn/file/ tokens.
 * @param {string} markdown
 */
export function countFeishuFileImages(markdown) {
  const matches = String(markdown).match(
    /!\[[^\]]*]\(https?:\/\/[^)\s]*feishu\.cn\/file\/[^)]+\)/gi
  )
  return matches ? matches.length : 0
}

/**
 * Build a URL-safe slug from heading text (keeps CJK).
 * @param {string} text
 * @param {Map<string, number>} [seen]
 */
export function slugifyHeading(text, seen = new Map()) {
  const base =
    text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[!\[\]\(\)]/g, "")
      .replace(/[*_`~]/g, "")
      .replace(/[^\p{L}\p{N}\u3400-\u9fff]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section"

  const count = seen.get(base) ?? 0
  seen.set(base, count + 1)
  return count === 0 ? base : `${base}-${count}`
}

/**
 * Extract structured headings from Markdown (skips fenced code / math).
 * Defaults to all H1–H6 so callers can run adaptive outline normalization.
 * @param {string} markdown
 * @param {{ maxLevel?: number, maxCount?: number }} [options]
 * @returns {Array<{ level: number, rawLevel: number, text: string, slug: string }>}
 */
export function extractHeadings(markdown, options = {}) {
  const maxLevel = options.maxLevel ?? 6
  const maxCount = options.maxCount ?? 200
  const { text: protectedText, slots } = protectRegions(String(markdown))
  const seen = new Map()
  /** @type {Array<{ level: number, rawLevel: number, text: string, slug: string }>} */
  const headings = []

  for (const line of protectedText.split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line)
    if (!match) continue
    const level = match[1].length
    if (level > maxLevel) continue
    // Ignore placeholder-only lines that somehow survived.
    if (match[2].includes(PLACEHOLDER_PREFIX)) continue
    const raw = restoreRegions(match[2], slots)
      .replace(/\s+#+\s*$/, "")
      .replace(/\\([\\`*_{}\[\]()#+\-.!])/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
    if (!raw) continue
    headings.push({
      level,
      rawLevel: level,
      text: raw,
      slug: slugifyHeading(raw, seen),
    })
    if (headings.length >= maxCount) break
  }

  return headings
}

/**
 * Adaptive relative-depth TOC: map raw H1–H6 onto a 2-level outline.
 * Mirrors lib/data/backup-outline.ts (keep in sync).
 * @param {Array<{ level: number, rawLevel?: number, text: string, slug: string }>} headings
 * @param {{ sparseThreshold?: number }} [options]
 */
export function normalizeOutline(headings, options = {}) {
  const sparseThreshold = options.sparseThreshold ?? 2
  if (!Array.isArray(headings) || headings.length === 0) return []

  let list = headings.map((h) => ({
    rawLevel: h.rawLevel ?? h.level,
    text: h.text,
    slug: h.slug,
  }))

  const initialDepths = [...new Set(list.map((h) => h.rawLevel))].sort(
    (a, b) => a - b
  )
  const shallowest = initialDepths[0]
  const shallowCount = list.filter((h) => h.rawLevel === shallowest).length
  if (
    shallowCount === 1 &&
    list[0]?.rawLevel === shallowest &&
    list.some((h) => h.rawLevel > shallowest)
  ) {
    list = list.slice(1)
  }

  if (list.length === 0) return []

  const remaining = [...new Set(list.map((h) => h.rawLevel))].sort(
    (a, b) => a - b
  )

  let active = remaining.slice(0, Math.min(2, remaining.length))
  if (remaining.length >= 3) {
    const inTop2 = list.filter(
      (h) => h.rawLevel === remaining[0] || h.rawLevel === remaining[1]
    ).length
    if (inTop2 <= sparseThreshold) {
      active = remaining.slice(0, 3)
    }
  }

  const chapterDepth = active[0]
  const subsectionDepths = new Set(active.slice(1))

  if (active.length === 1) {
    return list
      .filter((h) => h.rawLevel === chapterDepth)
      .map((h) => ({
        level: 1,
        rawLevel: h.rawLevel,
        text: h.text,
        slug: h.slug,
      }))
  }

  return list
    .filter(
      (h) => h.rawLevel === chapterDepth || subsectionDepths.has(h.rawLevel)
    )
    .map((h) => ({
      level: h.rawLevel === chapterDepth ? 1 : 2,
      rawLevel: h.rawLevel,
      text: h.text,
      slug: h.slug,
    }))
}

/**
 * Collapse excessive blank lines and tidy whitespace around headings.
 * @param {string} text
 */
function tidyWhitespace(text) {
  const cleaned = text
    // Normalize newlines.
    .replace(/\r\n?/g, "\n")
    // Trim trailing spaces on each line (prefer clean git diffs).
    .replace(/[ \t]+$/gm, "")
    // No more than two consecutive blank lines.
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\n+/, "")
    .replace(/\n+$/, "")
  return cleaned ? `${cleaned}\n` : ""
}

/**
 * Convert docs_ai Markdown with Feishu XML tags into clean Markdown.
 * @param {string} input
 * @returns {string}
 */
export function normalizeFeishuMarkdown(input) {
  if (input == null) return ""
  const raw = String(input)
  if (!raw.trim()) return ""

  const { text: protectedText, slots } = protectRegions(raw)
  const rewritten = rewriteTags(protectedText)
  const indented = stripAccidentalProseIndent(rewritten)
  const tightened = tightenLooseLists(indented)
  const restored = restoreRegions(tightened, slots)
  return tidyWhitespace(restored)
}

/**
 * Replace broken external Feishu image embeds with a single note, or strip them.
 * Keeps non-Feishu images untouched. Used for site plain-text previews.
 *
 * @param {string} markdown
 * @param {{ placeholder?: boolean }} [options]
 * @returns {{ markdown: string, imageCount: number }}
 */
export function stripFeishuImagesForPreview(markdown, options = {}) {
  const placeholder = options.placeholder !== false
  const source = String(markdown)
  const imageCount = countFeishuFileImages(source)
  let out = source.replace(
    /!\[[^\]]*]\(https?:\/\/[^)\s]*feishu\.cn\/file\/[^)]+\)[ \t]*/gi,
    ""
  )
  out = tidyWhitespace(out)
  if (placeholder && imageCount > 0) {
    const note = `> 含 ${imageCount} 张配图/公式截图，请前往飞书查看完整图文版。\n\n`
    out = `${note}${out}`
  }
  return { markdown: out, imageCount }
}

/**
 * Build deterministic YAML frontmatter for a backup file.
 * No volatile timestamps — unchanged docs produce zero git diff.
 * @param {{
 *   title: string
 *   id: string
 *   collegeSlug: string
 *   collegeName?: string
 *   wikiUrl?: string
 *   objToken?: string
 *   objType?: string
 *   source?: string
 * }} meta
 */
export function buildFrontmatter(meta) {
  /** @type {Array<[string, string]>} */
  const entries = [
    ["title", meta.title],
    ["id", meta.id],
    ["college", meta.collegeSlug],
  ]
  if (meta.collegeName) entries.push(["collegeName", meta.collegeName])
  if (meta.wikiUrl) entries.push(["wikiUrl", meta.wikiUrl])
  if (meta.objToken) entries.push(["objToken", meta.objToken])
  if (meta.objType) entries.push(["objType", meta.objType])
  if (meta.source) entries.push(["source", meta.source])

  const lines = entries.map(([key, value]) => {
    const needsQuote =
      /[:#{}[\],&*?|>!%@`]/.test(value) ||
      value !== value.trim() ||
      value === "" ||
      /[\n\r]/.test(value)
    if (needsQuote) {
      const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
      return `${key}: "${escaped}"`
    }
    return `${key}: ${value}`
  })

  return `---\n${lines.join("\n")}\n---\n`
}

/**
 * Split a backup file into frontmatter fields + body.
 * @param {string} source
 * @returns {{ meta: Record<string, string>, body: string }}
 */
export function parseBackupDocument(source) {
  const text = String(source).replace(/^\uFEFF/, "")
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    return { meta: {}, body: text }
  }
  const end = text.indexOf("\n---", 4)
  if (end === -1) {
    return { meta: {}, body: text }
  }
  const rawFm = text.slice(4, end)
  let body = text.slice(end + 4)
  if (body.startsWith("\n")) body = body.slice(1)

  /** @type {Record<string, string>} */
  const meta = {}
  for (const line of rawFm.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue
    const colon = line.indexOf(":")
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    let value = line.slice(colon + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\")
    }
    meta[key] = value
  }

  return { meta, body }
}

/**
 * Compose a full backup Markdown document.
 * @param {string} markdown
 * @param {Parameters<typeof buildFrontmatter>[0]} meta
 */
export function composeBackupMarkdown(markdown, meta) {
  const body = normalizeFeishuMarkdown(markdown)
  // Drop a leading H1 that merely repeats the frontmatter title.
  const title = meta.title.trim()
  const deduped = body.replace(
    new RegExp(
      `^#\\s+${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n+`,
      "i"
    ),
    ""
  )
  return `${buildFrontmatter(meta)}\n${deduped}`.replace(/\n{3,}/g, "\n\n")
}

/**
 * Re-apply the current normalizer to an existing backup file's body,
 * keeping the original frontmatter fields.
 * @param {string} source
 */
export function renormalizeBackupDocument(source) {
  const { meta, body } = parseBackupDocument(source)
  if (!meta.id || !meta.title || !meta.college) {
    // Not a structured backup — normalize whole file as body.
    return normalizeFeishuMarkdown(source)
  }
  return composeBackupMarkdown(body, {
    title: meta.title,
    id: meta.id,
    collegeSlug: meta.college,
    collegeName: meta.collegeName,
    wikiUrl: meta.wikiUrl,
    objToken: meta.objToken,
    objType: meta.objType,
    source: meta.source,
  })
}

/**
 * Collect image + heading stats for a backup body (or full document).
 * @param {string} markdown
 */
export function backupBodyStats(markdown) {
  const { body } = parseBackupDocument(markdown)
  const source = body || String(markdown)
  const headings = extractHeadings(source, { maxLevel: 6, maxCount: 500 })
  const outline = normalizeOutline(headings)
  return {
    imageCount: countMarkdownImages(source),
    headingCount: outline.length,
    headings: outline,
  }
}

/**
 * Downgrade Feishu docs_ai Markdown (with proprietary XML tags) to
 * readable, git-friendly standard Markdown.
 *
 * Pure-text only: keeps https://feishu.cn/file/<token> links and
 * attachment references as-is. Does not download media.
 */

const PLACEHOLDER_PREFIX = "\uE000FEISHU_PROTECT_"
const PLACEHOLDER_SUFFIX = "\uE001"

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
  const restored = restoreRegions(rewritten, slots)
  return tidyWhitespace(restored)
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

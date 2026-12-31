/**
 * Adaptive relative-depth TOC normalization for Feishu Markdown backups.
 * Pure helpers — no filesystem / catalog imports (easy to unit-test).
 */

const PLACEHOLDER_PREFIX = "\uE000FEISHU_PROTECT_"
const PLACEHOLDER_SUFFIX = "\uE001"

export type BackupHeading = {
  /** Normalized outline level (1 = chapter, 2 = subsection) or raw ATX depth. */
  level: 1 | 2 | 3 | 4 | 5 | 6
  text: string
  slug: string
  /** Original ATX depth before relative normalization. */
  rawLevel?: 1 | 2 | 3 | 4 | 5 | 6
}

function protectFenced(text: string) {
  const slots: string[] = []
  const stash = (match: string) => {
    const index = slots.length
    slots.push(match)
    return `${PLACEHOLDER_PREFIX}${index}${PLACEHOLDER_SUFFIX}`
  }
  let out = text
  out = out.replace(/^(```|~~~)[^\n]*\n[\s\S]*?\n\1[ \t]*$/gm, stash)
  out = out.replace(/\$\$[\s\S]*?\$\$/g, stash)
  out = out.replace(/\\\[[\s\S]*?\\\]/g, stash)
  return { text: out, slots }
}

function restoreFenced(text: string, slots: string[]) {
  return text.replace(
    new RegExp(`${PLACEHOLDER_PREFIX}(\\d+)${PLACEHOLDER_SUFFIX}`, "g"),
    (_, index) => slots[Number(index)] ?? ""
  )
}

export function slugifyHeading(text: string, seen: Map<string, number>) {
  const base =
    text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[[\]()!]/g, "")
      .replace(/[*_`~]/g, "")
      .replace(/[^\p{L}\p{N}\u3400-\u9fff]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section"
  const count = seen.get(base) ?? 0
  seen.set(base, count + 1)
  return count === 0 ? base : `${base}-${count}`
}

/**
 * Extract all ATX headings H1–H6 (skips fenced code / display math).
 */
export function extractBackupHeadings(
  markdown: string,
  options: { maxCount?: number } = {}
): BackupHeading[] {
  const maxCount = options.maxCount ?? 200
  const { text: protectedText, slots } = protectFenced(markdown)
  const seen = new Map<string, number>()
  const headings: BackupHeading[] = []

  for (const line of protectedText.split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line)
    if (!match) continue
    const rawLevel = match[1].length as 1 | 2 | 3 | 4 | 5 | 6
    if (match[2].includes(PLACEHOLDER_PREFIX)) continue
    const raw = restoreFenced(match[2], slots)
      .replace(/\s+#+\s*$/, "")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
    if (!raw) continue
    headings.push({
      level: rawLevel,
      rawLevel,
      text: raw,
      slug: slugifyHeading(raw, seen),
    })
    if (headings.length >= maxCount) break
  }
  return headings
}

/**
 * Map raw H1–H6 depths onto a 2-level TOC (chapter / subsection).
 *
 * A. Drop a lone leading document-title heading when deeper content follows.
 * B. Collect remaining distinct depths ascending.
 * C. Map shallowest → level 1, next → level 2 (optionally absorb a 3rd depth
 *    into level 2 when the top two depths are extremely sparse).
 */
export function normalizeOutline(
  headings: BackupHeading[],
  options: { sparseThreshold?: number } = {}
): BackupHeading[] {
  const sparseThreshold = options.sparseThreshold ?? 2
  if (headings.length === 0) return []

  let list = headings.map((h) => ({
    rawLevel: (h.rawLevel ?? h.level) as 1 | 2 | 3 | 4 | 5 | 6,
    text: h.text,
    slug: h.slug,
  }))

  // Step A — strip a lone leading title at the shallowest depth.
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

  // Step B — distinct depths ascending.
  const remaining = [...new Set(list.map((h) => h.rawLevel))].sort(
    (a, b) => a - b
  )

  // Step C — pick active depths and map to normalized 1 / 2.
  let active = remaining.slice(0, Math.min(2, remaining.length))
  if (remaining.length >= 3) {
    const inTop2 = list.filter(
      (h) => h.rawLevel === remaining[0] || h.rawLevel === remaining[1]
    ).length
    if (inTop2 <= sparseThreshold) {
      // Absorb the next depth into the subsection tier.
      active = remaining.slice(0, 3)
    }
  }

  const chapterDepth = active[0]
  const subsectionDepths = new Set(active.slice(1))

  if (active.length === 1) {
    return list
      .filter((h) => h.rawLevel === chapterDepth)
      .map((h) => ({
        level: 1 as const,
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
      level: (h.rawLevel === chapterDepth ? 1 : 2) as 1 | 2,
      rawLevel: h.rawLevel,
      text: h.text,
      slug: h.slug,
    }))
}

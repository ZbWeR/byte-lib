/**
 * Build/server-time loader for Feishu plain-text backups under backups/docs/.
 *
 * Safe with 0, 3, or all docs present: missing files fall back to catalog metadata.
 * Structured so a follow-up full-text (⌘K) search can reuse the same parse helpers.
 */

import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { linkById, linksByCategory } from "@/lib/data/library"
import type { LibraryLink } from "@/lib/data/types"

const BACKUP_ROOT = join(process.cwd(), "backups/docs")
const MANIFEST_PATH = join(BACKUP_ROOT, "index.json")

export type BackupHeading = {
  level: 1 | 2 | 3
  text: string
  slug: string
}

export type BackupManifestEntry = {
  id: string
  title: string
  collegeSlug: string
  path: string
  wikiUrl?: string
  objToken?: string
  source?: string
  status?: string
  imageCount?: number
  headingCount?: number
}

export type BackupDocument = {
  id: string
  title: string
  collegeSlug: string
  collegeName?: string
  wikiUrl?: string
  objToken?: string
  source?: string
  /** Raw body Markdown (frontmatter stripped); may still contain feishu.cn/file images. */
  body: string
  /** Web-safe preview: Feishu images removed / noted. */
  previewMarkdown: string
  imageCount: number
  headingCount: number
  /** H1–H3 with slugs, capped. */
  headings: BackupHeading[]
  /** H1/H2 only — for llms / compact TOC. */
  outline: BackupHeading[]
  relativePath: string
}

type ManifestFile = {
  format?: string
  pureText?: boolean
  docCount?: number
  docs?: BackupManifestEntry[]
}

const FULLWIDTH_SPACE = "\u3000"
const PLACEHOLDER_PREFIX = "\uE000FEISHU_PROTECT_"
const PLACEHOLDER_SUFFIX = "\uE001"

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

export function parseSimpleFrontmatter(source: string): {
  meta: Record<string, string>
  body: string
} {
  const text = source.replace(/^\uFEFF/, "")
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    return { meta: {}, body: text }
  }
  const end = text.indexOf("\n---", 4)
  if (end === -1) return { meta: {}, body: text }
  const rawFm = text.slice(4, end)
  let body = text.slice(end + 4)
  if (body.startsWith("\n")) body = body.slice(1)

  const meta: Record<string, string> = {}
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

function slugifyHeading(text: string, seen: Map<string, number>) {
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

export function extractBackupHeadings(
  markdown: string,
  options: { maxLevel?: number; maxCount?: number } = {}
): BackupHeading[] {
  const maxLevel = options.maxLevel ?? 3
  const maxCount = options.maxCount ?? 200
  const { text: protectedText, slots } = protectFenced(markdown)
  const seen = new Map<string, number>()
  const headings: BackupHeading[] = []

  for (const line of protectedText.split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line)
    if (!match) continue
    const level = match[1].length as 1 | 2 | 3 | 4 | 5 | 6
    if (level > maxLevel || level < 1) continue
    if (match[2].includes(PLACEHOLDER_PREFIX)) continue
    const raw = restoreFenced(match[2], slots)
      .replace(/\s+#+\s*$/, "")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
    if (!raw) continue
    headings.push({
      level: level as 1 | 2 | 3,
      text: raw,
      slug: slugifyHeading(raw, seen),
    })
    if (headings.length >= maxCount) break
  }
  return headings
}

export function countMarkdownImages(markdown: string) {
  return (markdown.match(/!\[[^\]]*]\([^)]+\)/g) ?? []).length
}

export function countFeishuFileImages(markdown: string) {
  return (
    markdown.match(
      /!\[[^\]]*]\(https?:\/\/[^)\s]*feishu\.cn\/file\/[^)]+\)/gi
    ) ?? []
  ).length
}

/**
 * Drop broken Feishu file image embeds for site / agent plain-text views.
 */
export function toPreviewMarkdown(
  markdown: string,
  options: { note?: boolean } = {}
) {
  const note = options.note !== false
  const imageCount = countFeishuFileImages(markdown)
  let out = markdown.replace(
    /!\[[^\]]*]\(https?:\/\/[^)\s]*feishu\.cn\/file\/[^)]+\)[ \t]*/gi,
    ""
  )
  out = out
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\n+/, "")
    .replace(/\n+$/, "")
  out = out ? `${out}\n` : ""
  if (note && imageCount > 0) {
    out = `> 含 ${imageCount} 张配图/公式截图，请前往飞书查看完整图文版。\n\n${out}`
  }
  return { markdown: out, imageCount }
}

/** Optional excerpt for cards / markdown negotiation (plain-ish). */
export function excerptFromMarkdown(markdown: string, maxChars = 480) {
  const plain = markdown
    .replace(/^>.*$/gm, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/!\[[^\]]*]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/[*_`~>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
  if (plain.length <= maxChars) return plain
  return `${plain.slice(0, maxChars).trim()}…`
}

function loadManifest(): BackupManifestEntry[] {
  if (!existsSync(MANIFEST_PATH)) return []
  try {
    const raw = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as ManifestFile
    return Array.isArray(raw.docs) ? raw.docs : []
  } catch {
    return []
  }
}

const manifestEntries = loadManifest()

export const backupManifestById = new Map(
  manifestEntries.map((entry) => [entry.id, entry])
)

export const backedUpDocIds = new Set(backupManifestById.keys())

function resolveBackupAbsolutePath(entry: BackupManifestEntry) {
  const rel = entry.path.replaceAll("\\", "/")
  return join(BACKUP_ROOT, rel)
}

function parseBackupFile(
  entry: BackupManifestEntry,
  absolutePath: string
): BackupDocument | null {
  if (!existsSync(absolutePath)) return null
  let source: string
  try {
    source = readFileSync(absolutePath, "utf8")
  } catch {
    return null
  }

  const { meta, body: rawBody } = parseSimpleFrontmatter(source)
  const body = sanitizePreviewBody(rawBody)
  const headings = extractBackupHeadings(body, { maxLevel: 3, maxCount: 200 })
  const outline = headings.filter((h) => h.level <= 2)
  const imageCount = entry.imageCount ?? countMarkdownImages(body)
  const { markdown: previewMarkdown } = toPreviewMarkdown(body, { note: true })

  return {
    id: meta.id || entry.id,
    title: meta.title || entry.title,
    collegeSlug: meta.college || entry.collegeSlug,
    collegeName: meta.collegeName,
    wikiUrl: meta.wikiUrl || entry.wikiUrl,
    objToken: meta.objToken || entry.objToken,
    source: meta.source || entry.source,
    body,
    previewMarkdown,
    imageCount,
    headingCount: entry.headingCount ?? outline.length,
    headings,
    outline,
    relativePath: entry.path,
  }
}

/** Lazy cache: only parse files that a page/route actually needs. */
const backupCache = new Map<string, BackupDocument | null>()

/**
 * Return a parsed backup for a doc id, or null when missing / unreadable.
 */
export function getBackupDocument(id: string): BackupDocument | null {
  if (backupCache.has(id)) {
    return backupCache.get(id) ?? null
  }
  const entry = backupManifestById.get(id)
  if (!entry) {
    // Manifest miss: try convention path via catalog link if present.
    const link = linkById.get(id)
    if (!link) {
      backupCache.set(id, null)
      return null
    }
    const guessRel = `${link.categorySlug}/${id}.md`
    const guessAbs = join(BACKUP_ROOT, guessRel)
    if (!existsSync(guessAbs)) {
      backupCache.set(id, null)
      return null
    }
    const synthetic: BackupManifestEntry = {
      id,
      title: link.displayTitle ?? link.title,
      collegeSlug: link.categorySlug,
      path: guessRel,
      wikiUrl: link.url,
    }
    const parsed = parseBackupFile(synthetic, guessAbs)
    backupCache.set(id, parsed)
    return parsed
  }

  const parsed = parseBackupFile(entry, resolveBackupAbsolutePath(entry))
  backupCache.set(id, parsed)
  return parsed
}

export function hasBackup(id: string) {
  return getBackupDocument(id) != null
}

/** All successfully loadable backups (eager). Prefer getBackupDocument for pages. */
export function listBackupDocuments(): BackupDocument[] {
  const docs: BackupDocument[] = []
  for (const entry of manifestEntries) {
    const doc = getBackupDocument(entry.id)
    if (doc) docs.push(doc)
  }
  return docs
}

export type DocPageModel = {
  link: LibraryLink
  backup: BackupDocument | null
  related: LibraryLink[]
}

/**
 * Assemble everything a `/d/[id]` page needs. Returns null for unknown ids.
 */
export function getDocPageModel(id: string): DocPageModel | null {
  const link = linkById.get(id)
  if (!link) return null
  const backup = getBackupDocument(id)
  const related = (linksByCategory[link.categorySlug] ?? [])
    .filter((item) => item.id !== id)
    .slice(0, 6)
  return { link, backup, related }
}

/** Compact outline lines for llms-full / markdown negotiation. */
export function formatOutlineMarkdown(
  headings: BackupHeading[],
  options: { maxItems?: number } = {}
) {
  const maxItems = options.maxItems ?? 40
  const lines: string[] = []
  for (const heading of headings.slice(0, maxItems)) {
    if (heading.level === 1) {
      lines.push(`- ${heading.text}`)
    } else if (heading.level === 2) {
      lines.push(`  - ${heading.text}`)
    }
  }
  if (headings.length > maxItems) {
    lines.push(`- …另有 ${headings.length - maxItems} 个章节`)
  }
  return lines.join("\n")
}

/** Expose for PR2 full-text indexing without re-walking disk layout. */
export function backupRootPath() {
  return BACKUP_ROOT
}

export function backupManifestPath() {
  return MANIFEST_PATH
}

/** Strip leftover accidental indents if an older backup slips through. */
export function sanitizePreviewBody(markdown: string) {
  return markdown
    .split("\n")
    .map((line) => {
      if (!line) return line
      if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(line) || /^\s*>/.test(line)) {
        return line
      }
      if (line.startsWith(FULLWIDTH_SPACE) || /^ {4,}/.test(line)) {
        return line.replace(/^[ \u3000]+/, "")
      }
      return line
    })
    .join("\n")
}

export const MATCH_TITLE: "title"
export const MATCH_HEADING: "heading"
export const MATCH_DESC: "desc"
export const MATCH_BODY: "body"

export function markdownToPlain(markdown: string): string
export function normalizeSearchText(text: string): string
export function tokenizeQuery(query: string): string[]
export function splitMarkdownSections(
  markdown: string
): { heading: string; bodyMarkdown: string }[]
export function buildIndexDocument(input: {
  id: string
  title: string
  collegeSlug: string
  collegeName?: string
  description?: string
  body: string
  maxSectionChars?: number
}): {
  id: string
  t: string
  c: string
  cn: string
  d: string
  s: { h: string; b: string }[]
}
export function buildSearchIndex(
  documents: ReturnType<typeof buildIndexDocument>[]
): {
  v: number
  docCount: number
  docs: ReturnType<typeof buildIndexDocument>[]
}
export function extractHighlightedSnippet(
  text: string,
  query: string,
  options?: { radius?: number }
): { snippet: string; html: string }
export function escapeHtml(text: string): string
export function highlightHtml(
  text: string,
  queryOrTokens: string | string[]
): string
export function scoreIndexDocument(
  doc: ReturnType<typeof buildIndexDocument>,
  tokens: string[],
  options?: { maxSections?: number }
): {
  id: string
  title: string
  collegeSlug: string
  collegeName: string
  description: string
  kind: "title" | "heading" | "desc" | "body"
  score: number
  matchedSection: string
  snippet: string
  snippetHtml: string
  sections: { heading: string; kind: string }[]
} | null
export function searchIndex(
  index: { docs?: ReturnType<typeof buildIndexDocument>[] } | null | undefined,
  query: string,
  options?: { limit?: number; maxSections?: number }
): NonNullable<ReturnType<typeof scoreIndexDocument>>[]
export function stripFrontmatter(source: string): string

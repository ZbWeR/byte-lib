import { glossary } from "@/lib/data/glossary"
import { allCategory, categories, links } from "@/lib/data/library"
import type { Category, GlossaryTerm, LibraryLink } from "@/lib/data/types"
import { SHOW_GLOSSARY } from "@/lib/features"

/** 写进每篇文档 keywords 的站点通用词，编进索引会让「期末」「复习」命中全部馆藏。 */
const SITEWIDE_DOC_KEYWORDS = new Set(["飞书", "复习", "期末"])

export function matchesHaystack(haystack: string, query: string) {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) {
    return true
  }
  const hay = haystack.toLowerCase()
  return tokens.every((token) => hay.includes(token))
}

export type SearchCategory = {
  kind: "category"
  id: string
  haystack: string
  category: Category
  count: number
}

export type SearchTerm = {
  kind: "term"
  id: string
  haystack: string
  term: GlossaryTerm
}

export type SearchNav = {
  kind: "nav"
  id: "home" | "glossary" | "friends"
  haystack: string
  label: string
}

export type SearchDoc = {
  kind: "doc"
  id: string
  haystack: string
  link: LibraryLink
  /** Present when the hit comes from the lazy full-text index. */
  fulltext?: {
    matchKind: "title" | "heading" | "desc" | "body"
    matchedSection: string
    snippet: string
    snippetHtml: string
    score: number
  }
}

const linkCountBySlug = links.reduce<Record<string, number>>((acc, link) => {
  acc[link.categorySlug] = (acc[link.categorySlug] ?? 0) + 1
  return acc
}, {})

function categorySearchEntry(
  category: Category,
  count: number,
  extraHaystack = ""
): SearchCategory {
  return {
    kind: "category",
    id: category.slug,
    category,
    count,
    haystack: [
      category.name,
      category.nameEn,
      category.tagline,
      category.description,
      category.tags.join(" "),
      category.slug,
      extraHaystack,
    ]
      .join(" ")
      .toLowerCase(),
  }
}

export const searchCategories: SearchCategory[] = [
  categorySearchEntry(
    allCategory,
    links.length,
    "所有学院 全部分类 馆藏 通览 entire library"
  ),
  ...categories.map((category) =>
    categorySearchEntry(category, linkCountBySlug[category.slug] ?? 0)
  ),
]

export const searchTerms: SearchTerm[] = glossary.map((term) => ({
  kind: "term",
  id: term.id,
  term,
  haystack: [
    term.term,
    term.en ?? "",
    term.alias?.join(" ") ?? "",
    term.summary,
    term.keywords?.join(" ") ?? "",
    term.group,
  ]
    .join(" ")
    .toLowerCase(),
}))

export const searchDocs: SearchDoc[] = links.map((link) => ({
  kind: "doc",
  id: link.id,
  link,
  haystack: [
    link.title,
    link.displayTitle ?? "",
    link.description,
    link.tags.join(" "),
    (link.keywords ?? [])
      .filter((keyword) => !SITEWIDE_DOC_KEYWORDS.has(keyword))
      .join(" "),
  ]
    .join(" ")
    .toLowerCase(),
}))

export const searchNav: SearchNav[] = [
  {
    kind: "nav",
    id: "home",
    label: "返回首页",
    haystack: "返回首页 图书馆 首页 home stage 舞台",
  },
  {
    kind: "nav",
    id: "friends",
    label: "打开友情链接",
    haystack: "打开友情链接 friends 友链 交换链接 友链申请 ac-wiki 友情链接",
  },
  ...(SHOW_GLOSSARY
    ? [
        {
          kind: "nav" as const,
          id: "glossary" as const,
          label: "打开概念词典",
          haystack: "打开概念词典 glossary 词典 黑话 名词 概念",
        },
      ]
    : []),
]

export type FilterSearchOptions = {
  /**
   * Ranked full-text hits from the lazy `/search-index.json` index.
   * When provided (even as []), document results come from these hits
   * instead of the catalog title/description haystack — except when the
   * index is still loading / failed and the caller omits this field, in
   * which case we keep the existing catalog fallback.
   */
  fulltextHits?: Array<{
    id: string
    matchKind: "title" | "heading" | "desc" | "body"
    matchedSection: string
    snippet: string
    snippetHtml: string
    score: number
  }>
}

export function filterSearch(query: string, options: FilterSearchOptions = {}) {
  const q = query.trim()
  const empty = q.length === 0

  if (empty) {
    return {
      categories: searchCategories,
      docs: [] as SearchDoc[],
      terms: [] as SearchTerm[],
      nav: searchNav,
    }
  }

  const docs =
    options.fulltextHits !== undefined
      ? mergeFulltextDocs(options.fulltextHits)
      : searchDocs
          .filter((item) => matchesHaystack(item.haystack, q))
          .sort(compareSearchDocs(q))

  return {
    categories: searchCategories.filter((item) =>
      matchesHaystack(item.haystack, q)
    ),
    docs,
    terms: SHOW_GLOSSARY
      ? searchTerms.filter((item) => matchesHaystack(item.haystack, q))
      : [],
    nav: searchNav.filter((item) => matchesHaystack(item.haystack, q)),
  }
}

const searchDocById = new Map(searchDocs.map((item) => [item.id, item]))

function mergeFulltextDocs(
  hits: NonNullable<FilterSearchOptions["fulltextHits"]>
): SearchDoc[] {
  const out: SearchDoc[] = []
  for (const hit of hits) {
    const base = searchDocById.get(hit.id)
    if (!base) continue
    out.push({
      ...base,
      fulltext: {
        matchKind: hit.matchKind,
        matchedSection: hit.matchedSection,
        snippet: hit.snippet,
        snippetHtml: hit.snippetHtml,
        score: hit.score,
      },
    })
  }
  return out
}

function compareSearchDocs(query: string) {
  return (a: SearchDoc, b: SearchDoc) => {
    const aTitle = docTitleMatches(a, query)
    const bTitle = docTitleMatches(b, query)
    if (aTitle !== bTitle) {
      return aTitle ? -1 : 1
    }
    return (b.link.pv ?? 0) - (a.link.pv ?? 0)
  }
}

function docTitleMatches(item: SearchDoc, query: string) {
  return matchesHaystack(
    [item.link.title, item.link.displayTitle ?? ""].join(" "),
    query
  )
}

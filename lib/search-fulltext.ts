/**
 * Client-side full-text search over the static index at /search-index.json.
 *
 * The index is lazy-fetched the first time ⌘K opens (or the user types), then
 * cached in memory. It is never imported into the initial homepage bundle.
 */

import {
  MATCH_BODY,
  MATCH_DESC,
  MATCH_HEADING,
  MATCH_TITLE,
  extractHighlightedSnippet,
  highlightHtml,
  searchIndex as searchIndexPure,
  tokenizeQuery,
} from "../scripts/lib/search-index.mjs"

export {
  MATCH_BODY,
  MATCH_DESC,
  MATCH_HEADING,
  MATCH_TITLE,
  extractHighlightedSnippet,
  highlightHtml,
  tokenizeQuery,
}

export type SearchIndexSection = {
  h: string
  b: string
}

export type SearchIndexDocument = {
  id: string
  t: string
  c: string
  cn: string
  d: string
  s: SearchIndexSection[]
}

export type SearchIndex = {
  v: number
  docCount: number
  docs: SearchIndexDocument[]
}

export type FulltextHit = {
  id: string
  title: string
  collegeSlug: string
  collegeName: string
  description: string
  kind:
    | typeof MATCH_TITLE
    | typeof MATCH_HEADING
    | typeof MATCH_DESC
    | typeof MATCH_BODY
  score: number
  matchedSection: string
  snippet: string
  snippetHtml: string
  sections: { heading: string; kind: string }[]
}

export const SEARCH_INDEX_URL = "/search-index.json"

export type SearchIndexStatus = "idle" | "loading" | "ready" | "error"

type CacheState =
  | { status: "idle"; index: null; error: null }
  | { status: "loading"; index: null; error: null; promise: Promise<SearchIndex | null> }
  | { status: "ready"; index: SearchIndex; error: null }
  | { status: "error"; index: null; error: unknown }

let cache: CacheState = { status: "idle", index: null, error: null }
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

export function subscribeSearchIndex(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getSearchIndexSnapshot(): {
  status: SearchIndexStatus
  index: SearchIndex | null
} {
  return { status: cache.status, index: cache.index }
}

export function getSearchIndexStatus(): SearchIndexStatus {
  return cache.status
}

export function peekSearchIndex(): SearchIndex | null {
  return cache.index
}

export function resetSearchIndexCache() {
  cache = { status: "idle", index: null, error: null }
  emit()
}

/**
 * Ensure the full-text index is loaded. Safe to call repeatedly; concurrent
 * callers share one fetch. Returns null on network / parse failure.
 */
export function loadSearchIndex(
  options: { url?: string; signal?: AbortSignal } = {}
): Promise<SearchIndex | null> {
  if (cache.status === "ready") {
    return Promise.resolve(cache.index)
  }
  if (cache.status === "loading") {
    return cache.promise
  }

  const url = options.url ?? SEARCH_INDEX_URL
  const promise = (async () => {
    try {
      const response = await fetch(url, {
        signal: options.signal,
        headers: { Accept: "application/json" },
      })
      if (!response.ok) {
        throw new Error(`search index HTTP ${response.status}`)
      }
      const data = (await response.json()) as SearchIndex
      if (!data || !Array.isArray(data.docs)) {
        throw new Error("search index: invalid shape")
      }
      cache = { status: "ready", index: data, error: null }
      emit()
      return data
    } catch (error) {
      cache = { status: "error", index: null, error }
      emit()
      return null
    }
  })()

  cache = { status: "loading", index: null, error: null, promise }
  emit()
  return promise
}

export function searchFulltext(
  index: SearchIndex | null | undefined,
  query: string,
  options: { limit?: number; maxSections?: number } = {}
): FulltextHit[] {
  if (!index) return []
  return searchIndexPure(index, query, options) as FulltextHit[]
}

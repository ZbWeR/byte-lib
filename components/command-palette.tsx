"use client"

import {
  File01Icon,
  Home01Icon,
  Idea01Icon,
  LibraryIcon,
  Link01Icon,
  Search02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useMemo, useState, useSyncExternalStore } from "react"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { useNavigate } from "@/hooks/use-navigate"
import { categoryIcon } from "@/lib/category-icons"
import { SHOW_GLOSSARY } from "@/lib/features"
import {
  categoryPath,
  docPath,
  FRIENDS_PATH,
  glossaryPath,
  HOME_PATH,
} from "@/lib/paths"
import { filterSearch } from "@/lib/search"
import {
  getSearchIndexSnapshot,
  loadSearchIndex,
  searchFulltext,
  subscribeSearchIndex,
  type FulltextHit,
} from "@/lib/search-fulltext"
import { cn } from "@/lib/utils"

const SUGGESTIONS = ["三次握手", "死锁", "操作系统"] as const

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function matchKindLabel(kind: FulltextHit["kind"] | undefined) {
  switch (kind) {
    case "title":
      return "课名"
    case "heading":
      return "章节"
    case "desc":
      return "简介"
    case "body":
      return "知识点"
    default:
      return null
  }
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const indexState = useSyncExternalStore(
    subscribeSearchIndex,
    getSearchIndexSnapshot,
    getSearchIndexSnapshot
  )
  const navigate = useNavigate()

  // Prefetch the static full-text index as soon as ⌘K opens (or the user types).
  useEffect(() => {
    if (!open && !query.trim()) return
    if (indexState.status === "ready" || indexState.status === "loading") return
    void loadSearchIndex()
  }, [open, query, indexState.status])

  const fulltextHits = useMemo(() => {
    if (!indexState.index || !query.trim()) return null
    return searchFulltext(indexState.index, query, {
      limit: 32,
      maxSections: 2,
    })
  }, [indexState.index, query])

  const results = useMemo(() => {
    if (fulltextHits) {
      return filterSearch(query, {
        fulltextHits: fulltextHits.map((hit) => ({
          id: hit.id,
          matchKind: hit.kind,
          matchedSection: hit.matchedSection,
          snippet: hit.snippet,
          snippetHtml: hit.snippetHtml,
          score: hit.score,
        })),
      })
    }
    // Catalog title/description fallback while the index loads or if it fails.
    return filterSearch(query)
  }, [fulltextHits, query])

  const total =
    results.docs.length +
    results.categories.length +
    results.terms.length +
    results.nav.length

  const close = () => {
    onOpenChange(false)
    setQuery("")
  }

  const placeholder = SHOW_GLOSSARY
    ? "搜索课程、章节、知识点或概念…"
    : "搜索课程、章节或知识点…"

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) {
          setQuery("")
        }
      }}
      title="搜索"
      description="搜索课程标题、章节大纲与正文知识点"
      className="max-sm:top-[max(0.75rem,env(safe-area-inset-top))] max-sm:max-h-[min(36rem,calc(100dvh-1.5rem))] sm:max-w-xl"
    >
      <Command shouldFilter={false} className="rounded-3xl bg-transparent">
        <CommandInput
          placeholder={placeholder}
          value={query}
          onValueChange={setQuery}
        />
        <CommandList className="max-h-[min(20rem,calc(100dvh-12rem))] sm:max-h-80">
          <CommandEmpty>
            <div className="flex flex-col items-center gap-2 px-4 py-4">
              <HugeiconsIcon
                icon={Search02Icon}
                strokeWidth={2}
                className="size-6 text-muted-foreground/60"
              />
              <p className="text-sm text-muted-foreground">
                {query.trim()
                  ? `没有找到「${query}」相关的内容`
                  : "输入课名、章节或知识点开始搜索"}
              </p>
              <p className="text-xs text-muted-foreground/80">
                试试搜索：
                {SUGGESTIONS.map((hint, i) => (
                  <span key={hint}>
                    {i > 0 ? "、" : null}
                    <button
                      type="button"
                      className="text-foreground underline-offset-2 hover:underline"
                      onClick={() => setQuery(hint)}
                    >
                      {hint}
                    </button>
                  </span>
                ))}
              </p>
            </div>
          </CommandEmpty>

          {results.docs.length > 0 ? (
            <CommandGroup heading="文档">
              {results.docs.map((item) => {
                const title = item.link.displayTitle ?? item.link.title
                const kindLabel = matchKindLabel(item.fulltext?.matchKind)
                const section = item.fulltext?.matchedSection?.trim()
                const snippetHtml = item.fulltext?.snippetHtml
                const showSnippet =
                  Boolean(snippetHtml) &&
                  item.fulltext?.matchKind !== "title" &&
                  (item.fulltext?.snippet.trim() ?? "") !== title.trim()

                return (
                  <CommandItem
                    key={item.id}
                    value={`doc:${item.id}`}
                    onSelect={() => {
                      navigate(docPath(item.id))
                      close()
                    }}
                    className="items-start py-2"
                  >
                    <HugeiconsIcon
                      icon={File01Icon}
                      strokeWidth={2}
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <span className="min-w-0 flex-1 truncate font-medium">
                          {title}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {item.link.collegeName}
                        </span>
                      </div>
                      {kindLabel || section ? (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {kindLabel ? (
                            <span className="font-heading font-semibold text-sticker-pink">
                              {kindLabel}
                            </span>
                          ) : null}
                          {kindLabel && section ? " · " : null}
                          {section ? <span>{section}</span> : null}
                        </p>
                      ) : null}
                      {showSnippet ? (
                        <p
                          className={cn(
                            "mt-1 line-clamp-2 text-xs leading-relaxed text-foreground/80",
                            "[&_mark]:rounded-sm [&_mark]:bg-sticker-pink/25 [&_mark]:px-0.5 [&_mark]:text-foreground [&_mark]:not-italic"
                          )}
                          dangerouslySetInnerHTML={{ __html: snippetHtml! }}
                        />
                      ) : null}
                    </div>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          ) : null}

          {results.categories.length > 0 ? (
            <CommandGroup heading="分类">
              {results.categories.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`category:${item.id}`}
                  onSelect={() => {
                    navigate(categoryPath(item.category.slug))
                    close()
                  }}
                >
                  <HugeiconsIcon
                    icon={categoryIcon(item.category.slug)}
                    strokeWidth={2}
                    className="size-4 shrink-0"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {item.category.name}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                    {item.count} 篇文档
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          ) : null}

          {SHOW_GLOSSARY && results.terms.length > 0 ? (
            <CommandGroup heading="概念">
              {results.terms.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`term:${item.id}`}
                  onSelect={() => {
                    navigate(glossaryPath(item.term.id))
                    close()
                  }}
                >
                  <HugeiconsIcon
                    icon={Idea01Icon}
                    strokeWidth={2}
                    className="size-4 shrink-0"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {item.term.term}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.term.group}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          ) : null}

          {results.nav.length > 0 ? (
            <CommandGroup heading="前往">
              {results.nav.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`nav:${item.id}`}
                  onSelect={() => {
                    if (item.id === "glossary") {
                      navigate(glossaryPath())
                    } else if (item.id === "friends") {
                      navigate(FRIENDS_PATH)
                    } else {
                      navigate(HOME_PATH)
                    }
                    close()
                  }}
                >
                  <HugeiconsIcon
                    icon={
                      item.id === "glossary"
                        ? LibraryIcon
                        : item.id === "friends"
                          ? Link01Icon
                          : Home01Icon
                    }
                    strokeWidth={2}
                    className="size-4 shrink-0"
                  />
                  <span>{item.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ) : null}
        </CommandList>
        <div className="flex items-center gap-3 border-t-2 border-sticker-ink/10 px-3 py-2 font-heading text-xs font-semibold text-muted-foreground">
          <span className="hidden items-center gap-1 sm:flex">
            <Kbd>↵</Kbd> 打开
          </span>
          <span className="hidden items-center gap-1 sm:flex">
            <Kbd>↑↓</Kbd> 选择
          </span>
          <span className="hidden items-center gap-1 sm:flex">
            <Kbd>esc</Kbd> 关闭
          </span>
          <span className="ml-auto flex items-center gap-2 font-mono tabular-nums">
            {indexState.status === "loading" ? (
              <span className="text-muted-foreground/70">索引加载中</span>
            ) : null}
            {total} 条结果
          </span>
        </div>
      </Command>
    </CommandDialog>
  )
}

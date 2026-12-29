"use client"

import { useMemo, useState } from "react"

import type { BackupHeading } from "@/lib/data/backups"
import { cn } from "@/lib/utils"

type TocNode = {
  heading: BackupHeading
  children: BackupHeading[]
}

function groupOutline(headings: BackupHeading[]): TocNode[] {
  const nodes: TocNode[] = []
  let current: TocNode | null = null

  for (const heading of headings) {
    if (heading.level === 1) {
      current = { heading, children: [] }
      nodes.push(current)
      continue
    }
    if (heading.level === 2) {
      if (!current) {
        current = {
          heading: { level: 1, text: "章节", slug: "section-root" },
          children: [],
        }
        nodes.push(current)
      }
      current.children.push(heading)
    }
  }
  return nodes
}

type DocTocProps = {
  headings: BackupHeading[]
  className?: string
}

const COMPACT_THRESHOLD = 12

/**
 * Collapsible chapter outline. Many H1/H2 docs stay scannable by default;
 * expand reveals the full tree with an expand-all toggle for nested H2.
 */
export function DocToc({ headings, className }: DocTocProps) {
  const outline = useMemo(
    () => headings.filter((h) => h.level <= 2),
    [headings]
  )
  const nodes = useMemo(() => groupOutline(outline), [outline])
  const many = outline.length >= COMPACT_THRESHOLD
  const [open, setOpen] = useState(!many)
  const [expandAll, setExpandAll] = useState(false)

  if (outline.length === 0) return null

  return (
    <section
      className={cn(
        "rounded-[28px] border-2 border-white bg-card/80 p-5 shadow-[0_0_0_2.5px_var(--sticker-ink)] md:p-6",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-heading text-xs font-semibold tracking-[0.14em] text-sticker-blue uppercase">
            章节大纲
          </p>
          <h2 className="mt-1 font-heading text-xl tracking-tight">
            考点导览
            <span className="ml-2 font-mono text-sm text-muted-foreground tabular-nums">
              {outline.length}
            </span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {many ? (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="font-heading rounded-xl border-2 border-white bg-secondary px-3 py-1.5 text-xs font-semibold shadow-[0_0_0_2px_var(--sticker-ink)]"
            >
              {open ? "收起大纲" : "展开大纲"}
            </button>
          ) : null}
          {open && nodes.some((node) => node.children.length > 0) ? (
            <button
              type="button"
              onClick={() => setExpandAll((value) => !value)}
              className="font-heading rounded-xl border-2 border-white bg-background px-3 py-1.5 text-xs font-semibold shadow-[0_0_0_2px_var(--sticker-ink)]"
            >
              {expandAll ? "只看一级" : "展开全部小节"}
            </button>
          ) : null}
        </div>
      </div>

      {!open && many ? (
        <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-foreground/80">
          {nodes.slice(0, 8).map((node) => (
            <li key={node.heading.slug} className="truncate">
              {node.heading.text}
              {node.children.length > 0 ? (
                <span className="ml-2 font-mono text-xs text-muted-foreground tabular-nums">
                  {node.children.length}
                </span>
              ) : null}
            </li>
          ))}
          {nodes.length > 8 ? (
            <li className="text-xs text-muted-foreground">
              另有 {nodes.length - 8} 个一级章节…
            </li>
          ) : null}
        </ul>
      ) : null}

      {open || !many ? (
        <nav aria-label="章节大纲" className="mt-4">
          <ol className="space-y-3">
            {nodes.map((node) => {
              const showChildren =
                node.children.length > 0 &&
                (expandAll || !many || nodes.length <= 6)
              return (
                <li key={node.heading.slug}>
                  <p className="font-heading text-base font-semibold tracking-tight">
                    {node.heading.text}
                  </p>
                  {node.children.length > 0 ? (
                    showChildren ? (
                      <ol className="mt-1.5 space-y-1 border-l-2 border-border/80 pl-3 text-sm text-foreground/75">
                        {node.children.map((child) => (
                          <li key={child.slug}>{child.text}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {node.children.length} 个小节
                      </p>
                    )
                  ) : null}
                </li>
              )
            })}
          </ol>
        </nav>
      ) : null}
    </section>
  )
}

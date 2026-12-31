"use client"

import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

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

/** Collapsed visual height before the bottom fade + expand control. */
const COLLAPSED_MAX_PX = 360

/**
 * Full chapter outline (all H1/H2 expanded in the DOM). Tall outlines are
 * visually clamped with a gradient fade; expand reveals the rest via CSS only.
 */
export function DocToc({ headings, className }: DocTocProps) {
  const outline = useMemo(
    () => headings.filter((h) => h.level <= 2),
    [headings]
  )
  const nodes = useMemo(() => groupOutline(outline), [outline])
  const bodyRef = useRef<HTMLOListElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [needsClamp, setNeedsClamp] = useState(false)

  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!el) return

    const measure = () => {
      setNeedsClamp(el.scrollHeight > COLLAPSED_MAX_PX + 4)
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [nodes])

  if (outline.length === 0) return null

  const clamped = needsClamp && !expanded

  return (
    <section
      className={cn(
        "relative rounded-[28px] border-2 border-white bg-card p-5 shadow-[0_0_0_2.5px_var(--sticker-ink)] md:p-6",
        className
      )}
    >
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

      <div className="relative mt-4">
        <nav aria-label="章节大纲">
          <ol
            ref={bodyRef}
            className={cn(
              "space-y-3",
              clamped && "max-h-[360px] overflow-hidden"
            )}
          >
            {nodes.map((node) => (
              <li key={node.heading.slug}>
                <p className="font-heading text-base font-semibold tracking-tight">
                  {node.heading.text}
                </p>
                {node.children.length > 0 ? (
                  <ol className="mt-1.5 space-y-1 border-l-2 border-border/80 pl-3 text-sm text-foreground/75">
                    {node.children.map((child) => (
                      <li key={child.slug}>{child.text}</li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ol>
        </nav>

        {clamped ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-28 flex-col justify-end bg-gradient-to-t from-card from-25% via-card/85 to-transparent">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="pointer-events-auto mx-auto mb-0.5 inline-flex items-center gap-1.5 rounded-xl border-2 border-white bg-secondary px-3.5 py-1.5 font-heading text-xs font-semibold shadow-[0_0_0_2px_var(--sticker-ink)]"
            >
              展开完整大纲
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                strokeWidth={2}
                className="size-3.5"
              />
            </button>
          </div>
        ) : null}
      </div>

      {needsClamp && expanded ? (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white bg-background px-3.5 py-1.5 font-heading text-xs font-semibold shadow-[0_0_0_2px_var(--sticker-ink)]"
          >
            收起大纲
            <HugeiconsIcon
              icon={ArrowUp01Icon}
              strokeWidth={2}
              className="size-3.5"
            />
          </button>
        </div>
      ) : null}
    </section>
  )
}

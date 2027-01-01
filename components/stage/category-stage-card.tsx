"use client"

import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import type { CSSProperties, MouseEvent } from "react"

import { Separator } from "@/components/ui/separator"
import { accentClasses } from "@/lib/accents"
import { categoryIcon } from "@/lib/category-icons"
import type { Category, LibraryLink } from "@/lib/data/types"
import { categoryPath } from "@/lib/paths"
import { cn } from "@/lib/utils"

type CategoryStageCardProps = {
  category: Category
  offset: number
  active: boolean
  onActivate: () => void
  previewLinks: LibraryLink[]
  totalCount: number
  reducedMotion: boolean
}

function stageTransform(offset: number) {
  const abs = Math.abs(offset)
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1
  const x = abs === 0 ? 0 : abs === 1 ? 0.86 : abs === 2 ? 1.52 : 2
  const scale = abs === 0 ? 1 : abs === 1 ? 0.8 : abs === 2 ? 0.66 : 0.58
  const opacity = abs <= 2 ? 1 : 0
  const wash = abs === 0 ? 0 : abs === 1 ? 0.52 : 0.72
  const rotateY = abs === 0 ? 0 : abs === 1 ? -sign * 7 : -sign * 10
  const zIndex = abs === 0 ? 40 : abs === 1 ? 30 : abs === 2 ? 20 : 10
  const pointerEvents = abs <= 1 ? "auto" : "none"

  return {
    x: sign * x,
    scale,
    opacity,
    wash,
    rotateY,
    zIndex,
    pointerEvents: pointerEvents as "auto" | "none",
    abs,
  }
}

export function CategoryStageCard({
  category,
  offset,
  active,
  onActivate,
  previewLinks,
  totalCount,
  reducedMotion,
}: CategoryStageCardProps) {
  const t = stageTransform(offset)
  const classes = accentClasses[category.accent]
  const enterDelay = Math.min(t.abs, 2) * 60

  const onShellClick = (event: MouseEvent<HTMLDivElement>) => {
    if (active) {
      return
    }
    const target = event.target as HTMLElement | null
    if (target?.closest("a")) {
      return
    }
    onActivate()
  }

  const onCategoryNavClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (active || event.metaKey || event.ctrlKey || event.shiftKey) {
      return
    }
    event.preventDefault()
    onActivate()
  }

  return (
    <div
      data-stage-card=""
      data-slug={category.slug}
      data-offset={offset}
      aria-current={active ? "true" : undefined}
      className={cn(
        "stage-card-face absolute top-[var(--card-top)] left-1/2 h-[var(--card-h)] w-[var(--card-w)]",
        t.abs >= 2 && "max-[900px]:hidden"
      )}
      style={
        {
          marginLeft: "calc(var(--card-w) / -2)",
          transform: `translateX(calc(${t.x} * var(--card-w))) scale(${t.scale}) rotateY(${t.rotateY}deg)`,
          opacity: t.opacity,
          zIndex: t.zIndex,
          pointerEvents: t.pointerEvents,
          transition:
            "transform var(--dur-stage) var(--ease-stage), opacity 480ms var(--ease-soft)",
        } as CSSProperties
      }
    >
      <div
        role="group"
        aria-label={`${category.name} 分类卡片`}
        onClick={onShellClick}
        style={
          {
            animationDelay: `${enterDelay}ms`,
            // React treats unitless numbers as px; color-mix needs a raw number.
            "--sticker-fade": `${1 - t.wash}`,
          } as CSSProperties
        }
        className={cn(
          "relative flex min-h-full w-full animate-in cursor-pointer flex-col overflow-hidden rounded-[28px] sticker bg-card px-4 py-4 text-left duration-500 fade-in-0 outline-none [animation-fill-mode:backwards] slide-in-from-bottom-3 md:px-5 md:py-5",
          !reducedMotion &&
            "transition-[border-color,box-shadow] duration-[480ms] [transition-timing-function:var(--ease-soft)]",
          classes.sticker
        )}
      >
        <Link
          href={categoryPath(category.slug)}
          aria-label={`进入 ${category.name} 分类`}
          onClick={onCategoryNavClick}
          className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-3">
            <div
              className={cn(
                "grid size-9 place-items-center rounded-2xl border-2 border-white shadow-[0_0_0_2px_var(--sticker-ink)] md:size-10",
                classes.mono,
                classes.text
              )}
            >
              <HugeiconsIcon
                icon={categoryIcon(category.slug)}
                strokeWidth={2}
                className="size-4"
              />
            </div>
            <p className="rounded-full sticker-chip px-2 py-0.5 font-heading text-xs font-semibold text-foreground tabular-nums">
              <span className="font-mono">{totalCount}</span>
              {" 篇文档"}
            </p>
          </div>

          <p className="mt-3 font-heading text-[0.7rem] font-semibold tracking-[0.16em] text-sticker-blue uppercase md:mt-4 md:text-xs">
            {category.nameEn}
          </p>
          <h2 className="mt-1 font-heading text-2xl leading-[1.15] font-semibold tracking-tight md:mt-1.5 md:text-3xl">
            {category.name}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-foreground/75 md:mt-2 md:line-clamp-none md:text-base">
            {category.tagline}
          </p>
        </Link>

        <Separator className="mt-3 h-0.5 rounded-full bg-sticker-ink/15 md:mt-4" />

        <p className="mt-2.5 font-heading text-xs font-semibold tracking-[0.14em] text-sticker-pink md:mt-3">
          热门资料
        </p>
        <ul className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden md:mt-2 md:gap-2">
          {previewLinks.map((link, i) => (
            <li
              key={link.id}
              className={cn(
                "flex min-w-0 items-center gap-2.5",
                i >= 3 && "max-md:hidden"
              )}
            >
              <span
                className={cn(
                  "size-2.5 shrink-0 rounded-full border-2 border-white shadow-[0_0_0_1.5px_var(--sticker-ink)]",
                  classes.dot
                )}
              />
              <Link
                href={categoryPath(category.slug, link.id)}
                className="min-w-0 truncate py-0.5 font-medium text-foreground outline-none hover:underline hover:decoration-2 hover:underline-offset-3 focus-visible:ring-2 focus-visible:ring-ring"
                onClick={(event) => event.stopPropagation()}
              >
                {link.displayTitle ?? link.title}
              </Link>
            </li>
          ))}
          {previewLinks.length === 0 ? (
            <li className="text-sm text-muted-foreground">暂无公开文档</li>
          ) : null}
        </ul>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-3 z-20 rounded-[40px] bg-background"
        style={{
          opacity: t.wash,
          transition: reducedMotion
            ? "none"
            : "opacity 480ms var(--ease-soft)",
        }}
      />
    </div>
  )
}

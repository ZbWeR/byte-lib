"use client"

import Link from "next/link"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { DocMeta } from "@/components/doc-meta"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { accentClasses } from "@/lib/accents"
import type { AccentKey, LibraryLink } from "@/lib/data/types"
import { formatAge } from "@/lib/format"
import { docPath } from "@/lib/paths"
import { cn } from "@/lib/utils"

type LinkCardProps = {
  link: LibraryLink
  accent: AccentKey
  highlighted?: boolean
}

export function LinkCard({ link, accent, highlighted }: LinkCardProps) {
  const classes = accentClasses[accent]
  const title = link.displayTitle ?? link.title
  const age = formatAge(link.updatedAt)
  const landing = docPath(link.id)

  return (
    <article
      id={link.id}
      className={cn(
        "group relative flex min-w-0 flex-col rounded-[28px] sticker bg-card p-6 transition-all duration-[var(--dur-micro)] sticker-pop",
        classes.sticker,
        highlighted && ["outline-none", classes.highlight, "ring-4"]
      )}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <h3
          title={title}
          className="min-w-0 flex-1 text-lg leading-snug font-semibold"
        >
          {/*
            Stretched link: the ::after covers the whole card so any click
            goes to /d/[id]. Feishu arrow sits above it with relative z-10.
          */}
          <Link
            href={landing}
            className="block truncate outline-none transition-colors after:absolute after:inset-0 after:z-0 after:rounded-[28px] group-hover:text-sticker-pink focus-visible:text-sticker-pink focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-offset-2"
          >
            {title}
          </Link>
        </h3>
        <Tooltip>
          <TooltipTrigger
            delay={0}
            render={
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="直接跳转飞书原文"
                className="relative z-10 mt-0.5 rounded-lg p-1 text-sticker-pink opacity-70 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
            }
          >
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              strokeWidth={2}
              className="size-4 shrink-0"
            />
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={8}>
            直接跳转飞书原文
          </TooltipContent>
        </Tooltip>
      </div>

      {link.description ? (
        <p className="mt-2 line-clamp-3 leading-relaxed text-foreground/90">
          {link.description}
        </p>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-6">
        <DocMeta link={link} />
        {age ? (
          <Tooltip>
            <TooltipTrigger
              delay={200}
              render={
                <span className="ml-auto shrink-0 font-mono text-xs leading-none text-muted-foreground tabular-nums" />
              }
            >
              {age}
            </TooltipTrigger>
            <TooltipContent>
              {link.updatedAt
                ? `最近更新于 ${new Date(link.updatedAt).toLocaleDateString("zh-CN")}`
                : "最近更新"}
            </TooltipContent>
          </Tooltip>
        ) : null}
      </div>
    </article>
  )
}

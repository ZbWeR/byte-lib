import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  DOC_SUBMISSION_URL,
  ZBWER_INVITE,
  ZBWER_NAME,
} from "@/lib/contact"
import { cn } from "@/lib/utils"

type ContributeCtaProps = {
  /** Tighter layout for the site footer. */
  compact?: boolean
  className?: string
}

export function ContributeCta({
  compact = false,
  className,
}: ContributeCtaProps) {
  if (compact) {
    return (
      <p
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-foreground/55",
          className
        )}
      >
        <span>投稿资料</span>
        <span className="text-border" aria-hidden>
          ·
        </span>
        <a
          href={DOC_SUBMISSION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading font-semibold tracking-[0.04em] text-foreground/70 underline-offset-3 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          GitHub 表单
        </a>
        <span className="text-border" aria-hidden>
          /
        </span>
        <a
          href={ZBWER_INVITE}
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading font-semibold tracking-[0.04em] text-foreground/70 underline-offset-3 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          飞书 {ZBWER_NAME}
        </a>
      </p>
    )
  }

  return (
    <section
      aria-label="投稿新资料"
      className={cn("border-t border-border/70 pt-8", className)}
    >
      <p className="font-heading text-xs font-semibold tracking-[0.14em] text-sticker-blue uppercase">
        投稿
      </p>
      <h2 className="mt-1 font-heading text-xl tracking-tight">
        有新的复习资料想收录？
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
        提供飞书或公开文档链接即可。没有 GitHub 账号时，直接飞书联系维护者。
      </p>
      <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
        <li>
          <a
            href={DOC_SUBMISSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-sticker-pink underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            用 GitHub 表单投稿
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              strokeWidth={2}
              className="size-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </li>
        <li className="hidden text-border sm:block" aria-hidden>
          ·
        </li>
        <li>
          <a
            href={ZBWER_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-sticker-blue underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            飞书联系 {ZBWER_NAME}
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              strokeWidth={2}
              className="size-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </li>
      </ul>
    </section>
  )
}

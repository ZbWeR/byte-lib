import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { docFeedbackUrl, ZBWER_INVITE, ZBWER_NAME } from "@/lib/contact"

type DocFeedbackBarProps = {
  docName: string
  college: string
  /** Original Feishu document URL; omit to hide the comment link. */
  feishuUrl?: string
}

export function DocFeedbackBar({
  docName,
  college,
  feishuUrl,
}: DocFeedbackBarProps) {
  const feedbackHref = docFeedbackUrl({ docName, college })

  return (
    <section
      aria-label="文档反馈"
      className="mt-12 border-t border-border/70 pt-8"
    >
      <p className="font-heading text-xs font-semibold tracking-[0.14em] text-sticker-blue uppercase">
        反馈
      </p>
      <h2 className="mt-1 font-heading text-xl tracking-tight">
        发现内容有问题？
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
        内容过时、勘误或补充真题考点，任选一条路径即可。没有 GitHub
        账号时，直接飞书联系维护者。
      </p>

      <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
        <li>
          <a
            href={feedbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-sticker-pink underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            用 GitHub 表单反馈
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
        {feishuUrl ? (
          <>
            <li className="hidden text-border sm:block" aria-hidden>
              ·
            </li>
            <li>
              <a
                href={feishuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                在原飞书文档评论
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  strokeWidth={2}
                  className="size-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </li>
          </>
        ) : null}
      </ul>
    </section>
  )
}

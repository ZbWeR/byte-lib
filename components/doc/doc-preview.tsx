"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

type DocPreviewProps = {
  markdown: string
  imageCount: number
  className?: string
}

/**
 * Collapsible plain-text backup preview. Feishu file images are already
 * stripped/noted in `markdown` by the backup data layer.
 */
export function DocPreview({
  markdown,
  imageCount,
  className,
}: DocPreviewProps) {
  const [open, setOpen] = useState(false)
  const chars = markdown.trim().length

  if (!markdown.trim()) return null

  return (
    <section
      className={cn(
        "rounded-[28px] border-2 border-white bg-card/80 p-5 shadow-[0_0_0_2.5px_var(--sticker-ink)] md:p-6",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-heading text-xs font-semibold tracking-[0.14em] text-sticker-pink uppercase">
            纯文本备份
          </p>
          <h2 className="mt-1 font-heading text-xl tracking-tight">
            正文预览
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            约 {chars.toLocaleString("zh-CN")} 字
            {imageCount > 0
              ? ` · 飞书配图 ${imageCount} 张已省略，请到飞书看完整版`
              : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="font-heading rounded-xl border-2 border-white bg-secondary px-3 py-1.5 text-xs font-semibold shadow-[0_0_0_2px_var(--sticker-ink)]"
        >
          {open ? "收起预览" : "展开预览"}
        </button>
      </div>

      {!open ? (
        <pre className="mt-4 max-h-40 overflow-hidden whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/70">
          {markdown.trim().slice(0, 560)}
          {markdown.trim().length > 560 ? "…" : ""}
        </pre>
      ) : (
        <pre className="mt-4 max-h-[min(70vh,52rem)] overflow-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/85">
          {markdown.trim()}
        </pre>
      )}
    </section>
  )
}

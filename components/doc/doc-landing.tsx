import Link from "next/link"
import { ArrowLeft01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { DocMeta } from "@/components/doc-meta"
import { DocPreview } from "@/components/doc/doc-preview"
import { DocToc } from "@/components/doc/doc-toc"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { DocPageModel } from "@/lib/data/backups"
import { categoryBySlug } from "@/lib/data/library"
import { categoryPath, docPath, HOME_PATH } from "@/lib/paths"
import { cn } from "@/lib/utils"

type DocLandingProps = {
  model: DocPageModel
}

export function DocLanding({ model }: DocLandingProps) {
  const { link, backup, related } = model
  const title = link.displayTitle ?? link.title
  const category = categoryBySlug.get(link.categorySlug)
  const imageCount = backup?.imageCount ?? 0
  const hasOutline = (backup?.outline.length ?? 0) > 0

  return (
    <article className="mx-auto w-full max-w-3xl min-w-0 px-6 pt-24 pb-14 md:pt-28 md:pb-24">
      <nav
        aria-label="面包屑"
        className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
      >
        <Link href={HOME_PATH} className={buttonVariants({ variant: "ghost" })}>
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
          首页
        </Link>
        <span className="text-muted-foreground/50">/</span>
        {category ? (
          <Link
            href={categoryPath(link.categorySlug)}
            className="hover:text-foreground"
          >
            {category.name}
          </Link>
        ) : (
          <span>{link.collegeName ?? link.categorySlug}</span>
        )}
        <span className="text-muted-foreground/50">/</span>
        <span className="max-w-[12rem] truncate text-foreground sm:max-w-none">
          {title}
        </span>
      </nav>

      <header className="mt-6 space-y-4 md:mt-8">
        {category ? (
          <Badge variant="secondary" className="rounded-xl">
            {category.name}
          </Badge>
        ) : null}
        <h1 className="font-heading text-3xl tracking-tight md:text-4xl">
          {title}
        </h1>
        {link.description ? (
          <p className="text-base leading-relaxed text-foreground/80 md:text-lg">
            {link.description}
          </p>
        ) : null}
        <DocMeta link={link} />
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), "justify-center")}
        >
          前往飞书阅读完整图文版
          <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} />
        </a>
        {imageCount > 0 ? (
          <p className="text-sm text-muted-foreground">
            含 {imageCount} 张配图/公式截图，站内预览已省略
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            正文在飞书；本页提供考点大纲与纯文本备份入口
          </p>
        )}
      </div>

      {hasOutline && backup ? (
        <div className="mt-10">
          <DocToc headings={backup.outline} />
        </div>
      ) : null}

      {backup ? (
        <div className="mt-6">
          <DocPreview
            markdown={backup.previewMarkdown}
            imageCount={backup.imageCount}
          />
        </div>
      ) : (
        <section className="mt-10 rounded-[28px] border-2 border-dashed border-border bg-muted/40 p-5 md:p-6">
          <p className="font-heading text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            纯文本备份
          </p>
          <h2 className="mt-1 font-heading text-xl tracking-tight">
            尚未同步到站内
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/75">
            这篇文档还没有纯文本备份。请先通过飞书阅读完整图文版；备份陆续写入后，这里会出现章节大纲与可检索正文。
          </p>
        </section>
      )}

      {related.length > 0 ? (
        <section className="mt-12 border-t border-border/70 pt-8">
          <p className="font-heading text-xs font-semibold tracking-[0.14em] text-sticker-blue uppercase">
            同院相关
          </p>
          <h2 className="mt-1 font-heading text-xl tracking-tight">
            同一学院的其他笔记
          </h2>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  href={docPath(item.id)}
                  className="group flex items-baseline justify-between gap-3 rounded-2xl px-1 py-1.5 hover:bg-muted/60"
                >
                  <span className="font-heading text-base font-semibold tracking-tight group-hover:text-sticker-pink">
                    {item.displayTitle ?? item.title}
                  </span>
                  {item.description ? (
                    <span className="hidden max-w-[55%] truncate text-sm text-muted-foreground sm:inline">
                      {item.description}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
          {category ? (
            <p className="mt-4">
              <Link
                href={categoryPath(link.categorySlug)}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                查看 {category.name} 全部文档
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}
    </article>
  )
}

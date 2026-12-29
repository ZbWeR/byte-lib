import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DocLanding } from "@/components/doc/doc-landing"
import { JsonLd } from "@/components/json-ld"
import {
  formatOutlineMarkdown,
  getDocPageModel,
} from "@/lib/data/backups"
import { links } from "@/lib/data/library"
import { docJsonLd } from "@/lib/json-ld"
import { docPath } from "@/lib/paths"
import { buildPageMetadata } from "@/lib/seo"
import { SITE_NAME } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return links.map((link) => ({ id: link.id }))
}

function descriptionFor(model: NonNullable<ReturnType<typeof getDocPageModel>>) {
  const { link, backup } = model
  const parts: string[] = []
  if (link.description?.trim()) {
    parts.push(link.description.trim())
  }
  if (backup && backup.outline.length > 0) {
    const highlights = backup.outline
      .filter((h) => h.level === 1)
      .slice(0, 6)
      .map((h) => h.text)
    if (highlights.length > 0) {
      parts.push(`章节：${highlights.join("、")}`)
    }
  } else if (!parts.length) {
    parts.push(
      `${link.collegeName ?? "UESTC"} 期末复习笔记，前往飞书阅读完整图文版。`
    )
  }
  return parts.join(" ")
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const model = getDocPageModel(id)
  if (!model) {
    return { title: "未收录" }
  }
  const title = model.link.displayTitle ?? model.link.title
  const college = model.link.collegeName ?? model.link.categorySlug
  return buildPageMetadata({
    title: `${title} · ${college}`,
    description: descriptionFor(model),
    path: docPath(id),
    type: "article",
  })
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const model = getDocPageModel(id)
  if (!model) {
    notFound()
  }

  // Touch outline for SSR text presence (agents / view-source).
  const outlineHint =
    model.backup && model.backup.outline.length > 0
      ? formatOutlineMarkdown(model.backup.outline, { maxItems: 12 })
      : ""

  return (
    <>
      <JsonLd data={docJsonLd(model)} />
      {outlineHint ? (
        <span className="sr-only">
          {SITE_NAME} 章节大纲：{outlineHint}
        </span>
      ) : null}
      <DocLanding model={model} />
    </>
  )
}

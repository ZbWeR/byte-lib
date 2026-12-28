import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { CategoryDetail } from "@/components/category/category-detail"
import { CategoryDetailWithFocus } from "@/components/category/category-focus"
import { JsonLd } from "@/components/json-ld"
import {
  ALL_CATEGORY_SLUG,
  categories,
  resolveCategory,
} from "@/lib/data/library"
import { categoryJsonLd } from "@/lib/json-ld"
import { categoryPath } from "@/lib/paths"
import { buildPageMetadata } from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return [
    { slug: ALL_CATEGORY_SLUG },
    ...categories.map((category) => ({ slug: category.slug })),
  ]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = resolveCategory(slug)
  if (!category) {
    return { title: "未收录" }
  }
  return buildPageMetadata({
    title: category.name,
    description: category.description,
    path: categoryPath(slug),
  })
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!resolveCategory(slug)) {
    notFound()
  }

  const jsonLd = categoryJsonLd(slug)

  return (
    <>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      {/*
        Full-content Suspense fallback keeps document titles/blurbs/links in the
        prerendered HTML. useSearchParams lives only in the focus child.
      */}
      <Suspense fallback={<CategoryDetail slug={slug} />}>
        <CategoryDetailWithFocus slug={slug} />
      </Suspense>
    </>
  )
}

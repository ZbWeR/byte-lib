"use client"

import { useSearchParams } from "next/navigation"

import { CategoryDetail } from "@/components/category/category-detail"

/** Reads `?focus=` and passes it into the category view (must sit under Suspense). */
export function CategoryDetailWithFocus({ slug }: { slug: string }) {
  const searchParams = useSearchParams()
  const focus = searchParams.get("focus")
  return <CategoryDetail slug={slug} focus={focus} />
}

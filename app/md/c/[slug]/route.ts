import {
  ALL_CATEGORY_SLUG,
  categories,
  resolveCategory,
} from "@/lib/data/library"
import {
  categoryMarkdown,
  markdownResponse,
  notFoundMarkdown,
} from "@/lib/markdown"
import { categoryPath } from "@/lib/paths"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [
    { slug: ALL_CATEGORY_SLUG },
    ...categories.map((category) => ({ slug: category.slug })),
  ]
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params
  if (!resolveCategory(slug)) {
    return markdownResponse(notFoundMarkdown(categoryPath(slug)), {
      status: 404,
    })
  }
  const body = categoryMarkdown(slug)
  if (!body) {
    return markdownResponse(notFoundMarkdown(categoryPath(slug)), {
      status: 404,
    })
  }
  return markdownResponse(body)
}

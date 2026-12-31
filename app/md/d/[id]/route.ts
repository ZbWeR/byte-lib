import { links } from "@/lib/data/library"
import { docMarkdown, markdownResponse, notFoundMarkdown } from "@/lib/markdown"
import { docPath } from "@/lib/paths"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return links.map((link) => ({ id: link.id }))
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const body = docMarkdown(id)
  if (!body) {
    return markdownResponse(notFoundMarkdown(docPath(id)), { status: 404 })
  }
  return markdownResponse(body)
}

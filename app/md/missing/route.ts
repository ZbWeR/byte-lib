import { markdownResponse, notFoundMarkdown } from "@/lib/markdown"

export const dynamic = "force-static"

export function GET() {
  return markdownResponse(notFoundMarkdown(), { status: 404 })
}

import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

import {
  categoryMarkdown,
  docMarkdown,
  friendsMarkdown,
  homeMarkdown,
  notFoundMarkdown,
} from "@/lib/markdown"
import { isNonCanonicalHost } from "@/lib/site"

const MD_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept",
  "Cache-Control": "public, max-age=3600",
} as const

function wantsMarkdown(request: NextRequest) {
  const accept = request.headers.get("accept") ?? ""
  return accept.includes("text/markdown")
}

function markdownForPath(pathname: string) {
  if (pathname === "/") {
    return { body: homeMarkdown(), status: 200 }
  }
  if (pathname === "/friends") {
    return { body: friendsMarkdown(), status: 200 }
  }
  if (pathname.startsWith("/c/")) {
    const slug = pathname.slice(3)
    const body = categoryMarkdown(slug)
    if (body) {
      return { body, status: 200 }
    }
    return { body: notFoundMarkdown(pathname), status: 404 }
  }
  if (pathname.startsWith("/d/")) {
    const id = pathname.slice(3)
    const body = docMarkdown(id)
    if (body) {
      return { body, status: 200 }
    }
    return { body: notFoundMarkdown(pathname), status: 404 }
  }
  return { body: notFoundMarkdown(pathname), status: 404 }
}

/**
 * - Serve Markdown when `Accept: text/markdown` (with `Vary: Accept`).
 * - Non-canonical hosts (e.g. *.vercel.app) get X-Robots-Tag: noindex.
 */
export function proxy(request: NextRequest) {
  if (wantsMarkdown(request)) {
    const { body, status } = markdownForPath(request.nextUrl.pathname)
    return new NextResponse(body, { status, headers: MD_HEADERS })
  }

  const response = NextResponse.next()
  const host = request.headers.get("host")
  if (isNonCanonicalHost(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow")
  }
  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
}

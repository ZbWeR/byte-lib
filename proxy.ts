import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

import { isNonCanonicalHost } from "@/lib/site"

/**
 * Non-canonical hosts (e.g. *.vercel.app) keep serving the app for previews,
 * but advertise noindex so crawlers prefer https://www.iuestc.com.
 */
export function proxy(request: NextRequest) {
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

import {
  SITE_BLURB,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/contact"
import { catalogStats } from "@/lib/data/catalog"

/** Canonical origin without trailing slash. */
export const SITE_ORIGIN = "https://www.iuestc.com"

export const SITE_GITHUB = "https://github.com/ZbWeR/byte-lib"

export const SITE_OG_IMAGE = "/iuestc-byte-lib.png"

export const CANONICAL_HOST = "www.iuestc.com"

/** Hosts that serve the same app but should not be indexed. */
export function isNonCanonicalHost(host: string | null | undefined) {
  if (!host) return false
  const hostname = host.split(":")[0]?.toLowerCase() ?? ""
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") {
    return false
  }
  return hostname !== CANONICAL_HOST && hostname !== "iuestc.com"
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path
  }
  const normalized = path.startsWith("/") ? path : `/${path}`
  if (normalized === "/") {
    return `${SITE_ORIGIN}/`
  }
  return `${SITE_ORIGIN}${normalized}`
}

export function defaultDescription() {
  return (
    SITE_BLURB ||
    `${catalogStats.collegeCount} 个学院、${catalogStats.docCount} 篇期末复习文档，按学院收录成电人自己整理的飞书笔记。`
  )
}

export function siteTitle(page?: string) {
  if (!page) {
    return `${SITE_NAME} · ${SITE_TAGLINE}`
  }
  return `${page} · ${SITE_NAME}`
}

export { SITE_NAME, SITE_TAGLINE, SITE_URL, SITE_BLURB }

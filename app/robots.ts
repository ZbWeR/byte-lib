import type { MetadataRoute } from "next"

import { absoluteUrl, CANONICAL_HOST } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/lab/", "/md/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: CANONICAL_HOST,
  }
}

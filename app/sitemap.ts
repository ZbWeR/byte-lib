import type { MetadataRoute } from "next"

import {
  ALL_CATEGORY_SLUG,
  categories,
  links,
  linksForCategory,
} from "@/lib/data/library"
import { categoryPath, docPath, FRIENDS_PATH, HOME_PATH } from "@/lib/paths"
import { absoluteUrl } from "@/lib/site"

function latestUpdated(slug: string) {
  const categoryLinks = linksForCategory(slug)
  let latest: string | undefined
  for (const link of categoryLinks) {
    if (!link.updatedAt) continue
    if (!latest || link.updatedAt > latest) {
      latest = link.updatedAt
    }
  }
  return latest
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(HOME_PATH),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl(FRIENDS_PATH),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl(categoryPath(ALL_CATEGORY_SLUG)),
      lastModified: latestUpdated(ALL_CATEGORY_SLUG) ?? now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ]

  for (const category of categories) {
    entries.push({
      url: absoluteUrl(categoryPath(category.slug)),
      lastModified: latestUpdated(category.slug) ?? now,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  }

  for (const link of links) {
    entries.push({
      url: absoluteUrl(docPath(link.id)),
      lastModified: link.updatedAt ? new Date(link.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.7,
    })
  }

  return entries
}

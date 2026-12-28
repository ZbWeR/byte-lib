import type { Metadata } from "next"

import {
  absoluteUrl,
  defaultDescription,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_ORIGIN,
  SITE_TAGLINE,
} from "@/lib/site"

type PageMetaInput = {
  title?: string
  description?: string
  path?: string
  type?: "website" | "article"
}

export function buildPageMetadata({
  title,
  description = defaultDescription(),
  path = "/",
  type = "website",
}: PageMetaInput = {}): Metadata {
  const url = absoluteUrl(path)
  const ogTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · ${SITE_TAGLINE}`

  return {
    title: title || undefined,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: "zh_CN",
      url,
      siteName: SITE_NAME,
      title: ogTitle,
      description,
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1280,
          height: 580,
          alt: `${SITE_NAME} · ${SITE_TAGLINE}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [SITE_OG_IMAGE],
    },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `${SITE_NAME} · ${SITE_TAGLINE}`,
    template: `%s · ${SITE_NAME}`,
  },
  description: defaultDescription(),
  applicationName: SITE_NAME,
  authors: [{ name: `${SITE_NAME} 编辑组`, url: SITE_ORIGIN }],
  creator: `${SITE_NAME} 编辑组`,
  keywords: [
    "UESTC",
    "电子科技大学",
    "成电",
    "期末复习",
    "飞书文档",
    "Byte Lib",
    "复习笔记",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
    types: {
      "text/markdown": absoluteUrl("/llms.txt"),
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    title: `${SITE_NAME} · ${SITE_TAGLINE}`,
    description: defaultDescription(),
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1280,
        height: 580,
        alt: `${SITE_NAME} · ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · ${SITE_TAGLINE}`,
    description: defaultDescription(),
    images: [SITE_OG_IMAGE],
  },
  other: {
    "is-agentic-site-type": "content",
  },
}

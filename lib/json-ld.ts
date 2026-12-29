import type { DocPageModel } from "@/lib/data/backups"
import { catalogStats } from "@/lib/data/catalog"
import {
  ALL_CATEGORY_SLUG,
  categories,
  linksForCategory,
  resolveCategory,
} from "@/lib/data/library"
import type { LibraryLink } from "@/lib/data/types"
import { categoryPath, docPath, FRIENDS_PATH, HOME_PATH } from "@/lib/paths"
import {
  absoluteUrl,
  defaultDescription,
  SITE_GITHUB,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_TAGLINE,
} from "@/lib/site"

function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: SITE_NAME,
    alternateName: ["成电人的电子图书馆", "iUESTC Byte Lib"],
    url: absoluteUrl(HOME_PATH),
    description: defaultDescription(),
    logo: absoluteUrl(SITE_OG_IMAGE),
    sameAs: [SITE_GITHUB],
  }
}

function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: SITE_NAME,
    alternateName: SITE_TAGLINE,
    url: absoluteUrl(HOME_PATH),
    description: defaultDescription(),
    inLanguage: "zh-CN",
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
  }
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "ItemList",
        "@id": `${absoluteUrl("/")}#colleges`,
        name: `${SITE_NAME} 学院分类`,
        numberOfItems: categories.length,
        itemListElement: categories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.name,
          url: absoluteUrl(categoryPath(category.slug)),
          description: category.tagline,
        })),
      },
    ],
  }
}

function listItemForDoc(link: LibraryLink, position: number) {
  const title = link.displayTitle ?? link.title
  return {
    "@type": "ListItem",
    position,
    item: {
      "@type": "CreativeWork",
      name: title,
      url: link.url,
      description: link.description || undefined,
      isPartOf: absoluteUrl(categoryPath(link.categorySlug)),
      identifier: link.id,
    },
  }
}

export function categoryJsonLd(slug: string) {
  const category = resolveCategory(slug)
  if (!category) return null

  const links = linksForCategory(slug)
  const pageUrl = absoluteUrl(categoryPath(slug))

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#page`,
        name: `${category.name} · ${SITE_NAME}`,
        description: category.description,
        url: pageUrl,
        isPartOf: { "@id": `${absoluteUrl("/")}#website` },
        about: category.name,
        numberOfItems: links.length,
        mainEntity: {
          "@type": "ItemList",
          "@id": `${pageUrl}#docs`,
          name: `${category.name} 文档列表`,
          numberOfItems: links.length,
          itemListElement: links.map((link, index) =>
            listItemForDoc(link, index + 1)
          ),
        },
      },
    ],
  }
}

export function friendsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `友情链接 · ${SITE_NAME}`,
    url: absoluteUrl(FRIENDS_PATH),
    description: `${SITE_NAME} 的友情链接与交换说明。`,
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: organizationJsonLd(),
  }
}

export function docJsonLd(model: DocPageModel) {
  const { link, backup } = model
  const title = link.displayTitle ?? link.title
  const pageUrl = absoluteUrl(docPath(link.id))
  const categoryUrl = absoluteUrl(categoryPath(link.categorySlug))
  const description =
    link.description ||
    `${link.collegeName ?? ""} 期末复习笔记`.trim() ||
    defaultDescription()

  const learningResource: Record<string, unknown> = {
    "@type": ["LearningResource", "Article"],
    "@id": `${pageUrl}#resource`,
    name: title,
    headline: title,
    description,
    url: pageUrl,
    inLanguage: "zh-CN",
    isPartOf: categoryUrl,
    identifier: link.id,
    learningResourceType: "复习笔记",
    provider: { "@id": `${absoluteUrl("/")}#organization` },
    sameAs: [link.url],
  }

  if (link.updatedAt) {
    learningResource.dateModified = link.updatedAt
  }
  if (link.createdAt) {
    learningResource.datePublished = link.createdAt
  }
  if (backup && backup.outline.length > 0) {
    learningResource.about = backup.outline
      .filter((h) => h.level === 1)
      .slice(0, 12)
      .map((h) => h.text)
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      learningResource,
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "首页",
            item: absoluteUrl(HOME_PATH),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: link.collegeName ?? link.categorySlug,
            item: categoryUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: pageUrl,
          },
        ],
      },
    ],
  }
}

export function siteStatsBlurb() {
  return `${catalogStats.collegeCount} 个学院、${catalogStats.docCount} 篇文档`
}

export { ALL_CATEGORY_SLUG }

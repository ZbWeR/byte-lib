import { friends } from "@/lib/data/friends"
import {
  ALL_CATEGORY_SLUG,
  categories,
  linksByCategory,
  linksForCategory,
  resolveCategory,
} from "@/lib/data/library"
import type { LibraryLink } from "@/lib/data/types"
import { categoryPath, FRIENDS_PATH, HOME_PATH } from "@/lib/paths"
import {
  absoluteUrl,
  defaultDescription,
  SITE_GITHUB,
  SITE_NAME,
  SITE_ORIGIN,
  SITE_TAGLINE,
} from "@/lib/site"
import { catalogStats } from "@/lib/data/catalog"

const MD_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept",
  "Cache-Control": "public, max-age=3600",
} as const

function docLine(link: LibraryLink) {
  const title = link.displayTitle ?? link.title
  const blurb = link.description?.trim()
  const siteLink = absoluteUrl(categoryPath(link.categorySlug, link.id))
  const parts = [
    `- [${title}](${siteLink})`,
    `  - 飞书: ${link.url}`,
  ]
  if (blurb) {
    parts.push(`  - ${blurb}`)
  }
  const stats: string[] = []
  if (link.charCount) stats.push(`${Math.round(link.charCount / 1000)}k 字`)
  if (link.uv) stats.push(`${link.uv} 人读过`)
  if (link.likeCount) stats.push(`${link.likeCount} 赞`)
  if (stats.length) {
    parts.push(`  - ${stats.join(" · ")}`)
  }
  return parts.join("\n")
}

export function markdownResponse(body: string, init?: ResponseInit) {
  return new Response(body, {
    ...init,
    headers: {
      ...MD_HEADERS,
      ...(init?.headers ?? {}),
    },
  })
}

export function homeMarkdown() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_TAGLINE}`,
    "",
    defaultDescription(),
    "",
    `馆藏：${catalogStats.collegeCount} 个学院 / 分类，${catalogStats.docCount} 篇文档。`,
    "",
    `站点：${SITE_ORIGIN}/`,
    `源码：${SITE_GITHUB}`,
    `机器可读索引：${absoluteUrl("/llms.txt")}`,
    `完整索引：${absoluteUrl("/llms-full.txt")}`,
    "",
    "## 学院分类",
    "",
  ]

  for (const category of categories) {
    const count = linksByCategory[category.slug]?.length ?? 0
    lines.push(
      `- [${category.name}](${absoluteUrl(categoryPath(category.slug))})（${category.nameEn}，${count} 篇）— ${category.tagline}`
    )
  }

  lines.push(
    "",
    `- [全部馆藏](${absoluteUrl(categoryPath(ALL_CATEGORY_SLUG))})`,
    `- [友情链接](${absoluteUrl(FRIENDS_PATH)})`,
    "",
    "## 使用说明",
    "",
    "- 文档正文在飞书云文档；本站负责按学院整理入口、简介与统计。",
    "- 浏览器请求返回 HTML；AI agent 可带 `Accept: text/markdown` 获取本页 Markdown。",
    "- 单篇文档高亮链接形如 `/c/<学院>?focus=<文档id>`。",
    ""
  )

  return lines.join("\n")
}

export function categoryMarkdown(slug: string) {
  const category = resolveCategory(slug)
  if (!category) {
    return null
  }

  const isAll = slug === ALL_CATEGORY_SLUG
  const lines = [
    `# ${category.name} · ${SITE_NAME}`,
    "",
    category.description,
    "",
    `页面：${absoluteUrl(categoryPath(slug))}`,
    "",
  ]

  if (isAll) {
    for (const item of categories) {
      const group = linksByCategory[item.slug] ?? []
      if (group.length === 0) continue
      lines.push(`## ${item.name}`, "")
      lines.push(`共 ${group.length} 篇。`, "")
      for (const link of group) {
        lines.push(docLine(link))
      }
      lines.push("")
    }
  } else {
    const items = linksForCategory(slug)
    lines.push(`共 ${items.length} 篇文档。`, "")
    for (const link of items) {
      lines.push(docLine(link))
    }
    lines.push("")
  }

  return lines.join("\n")
}

export function friendsMarkdown() {
  const lines = [
    `# 友情链接 · ${SITE_NAME}`,
    "",
    "收录同类高校知识站与学生开源项目，也欢迎互相挂链。",
    "",
    `页面：${absoluteUrl(FRIENDS_PATH)}`,
    "",
    "## 已收录",
    "",
  ]

  for (const friend of friends) {
    lines.push(`- [${friend.name}](${friend.url})`)
    if (friend.nameEn) lines.push(`  - ${friend.nameEn}`)
    lines.push(`  - ${friend.description}`)
    if (friend.github) lines.push(`  - GitHub: ${friend.github}`)
  }

  lines.push(
    "",
    "## 关于本站",
    "",
    `${SITE_NAME}（${SITE_TAGLINE}）由同学志愿维护，按学院收录期末复习飞书笔记。`,
    `官网：${SITE_ORIGIN}/`,
    `源码：${SITE_GITHUB}`,
    ""
  )

  return lines.join("\n")
}

export function notFoundMarkdown(path?: string) {
  return [
    `# 未收录 · ${SITE_NAME}`,
    "",
    path
      ? `路径 \`${path}\` 不在馆藏里。`
      : "请求的路径不在馆藏里。",
    "",
    "## 可以去",
    "",
    `- [首页](${absoluteUrl(HOME_PATH)})`,
    `- [全部馆藏](${absoluteUrl(categoryPath(ALL_CATEGORY_SLUG))})`,
    `- [友情链接](${absoluteUrl(FRIENDS_PATH)})`,
    `- [llms.txt](${absoluteUrl("/llms.txt")})`,
    `- [sitemap.xml](${absoluteUrl("/sitemap.xml")})`,
    "",
  ].join("\n")
}

export function llmsTxt() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_TAGLINE}`,
    "",
    defaultDescription(),
    "",
    `本文件面向 AI agent：汇总站点入口与 ${catalogStats.docCount} 篇文档的标题、简介和飞书链接。不包含飞书正文。`,
    "",
    "## 站点",
    "",
    `- [首页](${absoluteUrl(HOME_PATH)})：学院卡片舞台`,
    `- [全部馆藏](${absoluteUrl(categoryPath(ALL_CATEGORY_SLUG))})`,
    `- [友情链接](${absoluteUrl(FRIENDS_PATH)})`,
    `- [完整索引 llms-full.txt](${absoluteUrl("/llms-full.txt")})`,
    `- [sitemap.xml](${absoluteUrl("/sitemap.xml")})`,
    `- [robots.txt](${absoluteUrl("/robots.txt")})`,
    `- [GitHub](${SITE_GITHUB})`,
    "",
    "## 内容协商",
    "",
    "对 `/`、`/c/<slug>`、`/friends` 发送 `Accept: text/markdown` 可获得同页 Markdown（响应含 `Vary: Accept`）。",
    "",
    "## 学院",
    "",
  ]

  for (const category of categories) {
    const count = linksByCategory[category.slug]?.length ?? 0
    lines.push(
      `- [${category.name}](${absoluteUrl(categoryPath(category.slug))}): ${category.tagline}（${count} 篇）`
    )
  }

  lines.push("", "## 文档速览", "")

  for (const category of categories) {
    const group = linksByCategory[category.slug] ?? []
    if (group.length === 0) continue
    lines.push(`### ${category.name}`, "")
    for (const link of group) {
      const title = link.displayTitle ?? link.title
      const blurb = link.description?.trim()
      lines.push(`- [${title}](${link.url})${blurb ? ` — ${blurb}` : ""}`)
    }
    lines.push("")
  }

  lines.push(
    "## 可选",
    "",
    `- 友链申请：${absoluteUrl(FRIENDS_PATH)}#apply`,
    ""
  )

  return lines.join("\n")
}

export function llmsFullTxt() {
  const lines = [
    `# ${SITE_NAME} · Full Index`,
    "",
    `> ${SITE_TAGLINE}`,
    "",
    defaultDescription(),
    "",
    `生成自站点元数据（catalog / contributions / doc-desc），不含飞书正文。共 ${catalogStats.docCount} 篇。`,
    "",
    homeMarkdown(),
    "",
    "---",
    "",
  ]

  for (const category of categories) {
    const md = categoryMarkdown(category.slug)
    if (md) {
      lines.push(md, "", "---", "")
    }
  }

  lines.push(friendsMarkdown(), "")
  return lines.join("\n")
}

#!/usr/bin/env node
/**
 * 用飞书官方 docs_ai 接口拉取知识库文档的纯文本 Markdown 备份。
 *
 * 口径：
 * - 文档列表来自 lib/data/catalog.json（知识空间）+ contributions.json（站外投稿）
 * - POST /open-apis/docs_ai/v1/documents/{objToken}/fetch  format=markdown
 * - 不下载图片 / 附件，保留 https://feishu.cn/file/<token> 链接
 * - 把 docs_ai 专有 XML 标签降级为可读 Markdown
 * - 输出确定性 frontmatter（无 syncedAt），内容不变则 git diff 为零
 *
 * 认证：
 * 1. FEISHU_TENANT_ACCESS_TOKEN
 * 2. FEISHU_APP_ID + FEISHU_APP_SECRET（换 tenant_access_token）
 *
 * CLI：
 *   node scripts/backup-docs.mjs [--limit N] [--doc <id>] [--dry-run] [--concurrency N]
 *   node scripts/backup-docs.mjs --renormalize   # 不调飞书 API，就地重跑本地清洗器
 */

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import {
  backupBodyStats,
  composeBackupMarkdown,
  parseBackupDocument,
  renormalizeBackupDocument,
} from "./lib/feishu-markdown.mjs"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const CATALOG_FILE = join(ROOT, "lib/data/catalog.json")
const CONTRIBUTIONS_FILE = join(ROOT, "lib/data/contributions.json")
const BACKUP_ROOT = join(ROOT, "backups/docs")
const MANIFEST_FILE = join(BACKUP_ROOT, "index.json")
const README_FILE = join(BACKUP_ROOT, "README.md")

const OPEN_API = "https://open.feishu.cn/open-apis"
const WIKI_URL_BASE = "https://my.feishu.cn/wiki/"

/** Soft cap near Feishu's ~5 QPS guidance. */
const DEFAULT_CONCURRENCY = 2
const REQUEST_GAP_MS = 220

export function parseArgs(argv) {
  /** @type {{
   *   limit: number | null
   *   docIds: Set<string>
   *   dryRun: boolean
   *   concurrency: number
   *   renormalize: boolean
   * }} */
  const options = {
    limit: null,
    docIds: new Set(),
    dryRun: false,
    concurrency: DEFAULT_CONCURRENCY,
    renormalize: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    // npm/pnpm may forward a standalone "--" separator; ignore it.
    if (arg === "--") {
      continue
    }
    if (arg === "--renormalize") {
      options.renormalize = true
      continue
    }
    if (arg === "--dry-run") {
      options.dryRun = true
      continue
    }
    if (arg === "--limit") {
      const value = Number(argv[i + 1])
      if (!Number.isInteger(value) || value < 0) {
        fail(`无效的 --limit：${argv[i + 1]}`)
      }
      options.limit = value
      i += 1
      continue
    }
    if (arg.startsWith("--limit=")) {
      const value = Number(arg.slice("--limit=".length))
      if (!Number.isInteger(value) || value < 0) fail(`无效的 --limit：${arg}`)
      options.limit = value
      continue
    }
    if (arg === "--doc") {
      const id = argv[i + 1]
      if (!id) fail("--doc 需要文档 id")
      options.docIds.add(id)
      i += 1
      continue
    }
    if (arg.startsWith("--doc=")) {
      options.docIds.add(arg.slice("--doc=".length))
      continue
    }
    if (arg === "--concurrency") {
      const value = Number(argv[i + 1])
      if (!Number.isInteger(value) || value < 1) {
        fail(`无效的 --concurrency：${argv[i + 1]}`)
      }
      options.concurrency = value
      i += 1
      continue
    }
    if (arg === "--help" || arg === "-h") {
      log(
        "usage: node scripts/backup-docs.mjs [--limit N] [--doc <id>] [--dry-run] [--concurrency N] [--renormalize]"
      )
      process.exit(0)
    }
    fail(`未知参数：${arg}`)
  }

  return options
}

function log(message) {
  process.stderr.write(`${message}\n`)
}

function fail(message, code = 1) {
  log(`backup-docs: ${message}`)
  process.exit(code)
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length)
  let next = 0
  async function worker() {
    while (next < items.length) {
      const index = next
      next += 1
      results[index] = await fn(items[index], index)
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () =>
    worker()
  )
  await Promise.all(workers)
  return results
}

function isRetryable(error) {
  const message = error instanceof Error ? error.message : String(error)
  return /rate_limit|99991400|429|ECONNRESET|ETIMEDOUT|503|502/i.test(message)
}

async function withRetry(fn, attempts = 5) {
  let last
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn()
    } catch (error) {
      last = error
      if (i === attempts - 1 || !isRetryable(error)) throw error
      const delay = 700 * 2 ** i
      log(
        `backup-docs: retry ${i + 1}/${attempts - 1} in ${delay}ms (${error instanceof Error ? error.message : error})`
      )
      await sleep(delay)
    }
  }
  throw last
}

async function tenantAccessToken() {
  if (process.env.FEISHU_TENANT_ACCESS_TOKEN) {
    return process.env.FEISHU_TENANT_ACCESS_TOKEN
  }
  const appId = process.env.FEISHU_APP_ID
  const appSecret = process.env.FEISHU_APP_SECRET
  if (!appId || !appSecret) return null
  const response = await fetch(
    `${OPEN_API}/auth/v3/tenant_access_token/internal`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
    }
  )
  const json = await response.json()
  if (!json.tenant_access_token) {
    throw new Error(
      `tenant_access_token failed: ${json.msg || json.code || "unknown"}`
    )
  }
  return json.tenant_access_token
}

async function feishuFetch(path, token, { method = "GET", query, body } = {}) {
  const url = new URL(`${OPEN_API}${path}`)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") url.searchParams.set(key, value)
    }
  }
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  let json
  try {
    json = await response.json()
  } catch {
    throw new Error(
      `Feishu API ${path} failed: HTTP ${response.status} (non-JSON body)`
    )
  }

  if (response.status === 429 || json.code === 99991400) {
    throw new Error(
      `Feishu API ${path} rate-limited: HTTP ${response.status} code=${json.code ?? "?"} ${json.msg ?? ""}`.trim()
    )
  }

  if (!response.ok || json.code) {
    throw new Error(
      `Feishu API ${path} failed: HTTP ${response.status} code=${json.code ?? "?"} ${json.msg ?? json.message ?? ""}`.trim()
    )
  }
  return json.data
}

function loadJson(path) {
  return JSON.parse(readFileSync(path, "utf8"))
}

function wikiUrlFor(id, explicit) {
  if (typeof explicit === "string" && explicit.trim()) return explicit.trim()
  return `${WIKI_URL_BASE}${id}`
}

/**
 * Collect backup targets from catalog + contributions.
 * Catalog wins on duplicate ids.
 */
function collectTargets() {
  if (!existsSync(CATALOG_FILE)) {
    fail(`缺少 ${relative(ROOT, CATALOG_FILE)}，请先跑 pnpm sync:wiki`)
  }

  const catalog = loadJson(CATALOG_FILE)
  const colleges = Array.isArray(catalog.colleges) ? catalog.colleges : []
  const collegeNameBySlug = new Map(
    colleges.map((college) => [college.slug, college.name])
  )
  const snapshots = catalog.contributionSnapshots ?? {}

  /** @type {Map<string, object>} */
  const byId = new Map()

  for (const doc of catalog.docs ?? []) {
    if (!doc?.id || !doc?.title || !doc?.collegeSlug) continue
    byId.set(doc.id, {
      id: doc.id,
      title: String(doc.title).trim(),
      collegeSlug: doc.collegeSlug,
      collegeName: doc.collegeName || collegeNameBySlug.get(doc.collegeSlug),
      wikiUrl: wikiUrlFor(doc.id, doc.wikiUrl),
      nodeToken: doc.nodeToken || doc.id,
      objToken: doc.objToken || "",
      objType: doc.objType || "docx",
      source: "catalog",
    })
  }

  if (existsSync(CONTRIBUTIONS_FILE)) {
    const payload = loadJson(CONTRIBUTIONS_FILE)
    for (const item of payload.docs ?? []) {
      if (!item?.id || !item?.title || !item?.collegeSlug) continue
      if (byId.has(item.id)) continue
      const snap = snapshots[item.id] ?? {}
      byId.set(item.id, {
        id: item.id,
        title: String(item.title).trim(),
        collegeSlug: item.collegeSlug,
        collegeName: collegeNameBySlug.get(item.collegeSlug),
        wikiUrl: wikiUrlFor(item.id, item.wikiUrl),
        nodeToken: item.id,
        objToken: item.objToken || snap.objToken || "",
        objType: item.objType || snap.objType || "docx",
        source: "contribution",
      })
    }
  }

  return [...byId.values()].sort((a, b) => {
    const collegeCmp = a.collegeSlug.localeCompare(b.collegeSlug)
    if (collegeCmp !== 0) return collegeCmp
    return a.id.localeCompare(b.id)
  })
}

function filterTargets(targets, options) {
  let list = targets
  if (options.docIds.size > 0) {
    list = list.filter((doc) => options.docIds.has(doc.id))
    const missing = [...options.docIds].filter(
      (id) => !targets.some((doc) => doc.id === id)
    )
    for (const id of missing) {
      log(`backup-docs: warning: --doc ${id} 不在 catalog / contributions 中`)
    }
  }
  if (options.limit != null) {
    list = list.slice(0, options.limit)
  }
  return list
}

function isFullBackup(options) {
  return options.limit == null && options.docIds.size === 0
}

function backupRelativePath(doc) {
  return `${doc.collegeSlug}/${doc.id}.md`
}

function backupAbsolutePath(doc) {
  return join(BACKUP_ROOT, backupRelativePath(doc))
}

async function resolveObjToken(doc, token) {
  if (doc.objToken) return doc.objToken
  const data = await withRetry(() =>
    feishuFetch("/wiki/v2/spaces/get_node", token, {
      query: { token: doc.nodeToken || doc.id },
    })
  )
  const node = data.node ?? data
  if (!node?.obj_token) {
    throw new Error("get_node 未返回 obj_token")
  }
  if (node.obj_type) doc.objType = node.obj_type
  doc.objToken = node.obj_token
  return doc.objToken
}

async function fetchMarkdown(objToken, token) {
  const data = await withRetry(() =>
    feishuFetch(`/docs_ai/v1/documents/${objToken}/fetch`, token, {
      method: "POST",
      body: { format: "markdown" },
    })
  )
  const content =
    data?.content ??
    data?.markdown ??
    data?.data?.content ??
    data?.document?.content ??
    ""
  if (typeof content !== "string") {
    throw new Error("docs_ai fetch 未返回 markdown 字符串")
  }
  return content
}

function writeBackupFile(doc, markdown) {
  const abs = backupAbsolutePath(doc)
  mkdirSync(dirname(abs), { recursive: true })
  const composed = composeBackupMarkdown(markdown, {
    title: doc.title,
    id: doc.id,
    collegeSlug: doc.collegeSlug,
    collegeName: doc.collegeName,
    wikiUrl: doc.wikiUrl,
    objToken: doc.objToken,
    objType: doc.objType,
    source: doc.source,
  })
  writeFileSync(abs, composed, "utf8")
  const stats = statsForBackupFile(abs, composed)
  doc.imageCount = stats.imageCount
  doc.headingCount = stats.headingCount
  return composed
}

function listMarkdownFiles(dir, base = dir) {
  if (!existsSync(dir)) return []
  /** @type {string[]} */
  const files = []
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry)
    const st = statSync(abs)
    if (st.isDirectory()) {
      files.push(...listMarkdownFiles(abs, base))
    } else if (entry.endsWith(".md") && entry !== "README.md") {
      files.push(relative(base, abs).replaceAll("\\", "/"))
    }
  }
  return files
}

function cleanupStale(expectedRelPaths) {
  const expected = new Set(expectedRelPaths)
  const existing = listMarkdownFiles(BACKUP_ROOT)
  /** @type {string[]} */
  const removed = []
  for (const rel of existing) {
    if (expected.has(rel)) continue
    const abs = join(BACKUP_ROOT, rel)
    rmSync(abs, { force: true })
    removed.push(rel)
  }

  // Remove empty college directories.
  if (existsSync(BACKUP_ROOT)) {
    for (const entry of readdirSync(BACKUP_ROOT)) {
      const abs = join(BACKUP_ROOT, entry)
      if (!statSync(abs).isDirectory()) continue
      if (readdirSync(abs).length === 0) rmSync(abs, { recursive: true })
    }
  }

  return removed
}

/**
 * @param {string} absPath
 * @param {string} [composed]
 */
function statsForBackupFile(absPath, composed) {
  const source = composed ?? readFileSync(absPath, "utf8")
  const stats = backupBodyStats(source)
  return {
    imageCount: stats.imageCount,
    headingCount: stats.headingCount,
  }
}

function writeManifest(entries) {
  const payload = {
    format: "feishu-docs-ai-markdown",
    pureText: true,
    docCount: entries.length,
    docs: entries.map((entry) => ({
      id: entry.id,
      title: entry.title,
      collegeSlug: entry.collegeSlug,
      path: entry.path,
      wikiUrl: entry.wikiUrl,
      objToken: entry.objToken || undefined,
      source: entry.source,
      status: entry.status,
      imageCount: entry.imageCount ?? 0,
      headingCount: entry.headingCount ?? 0,
      error: entry.error || undefined,
    })),
  }
  mkdirSync(BACKUP_ROOT, { recursive: true })
  writeFileSync(MANIFEST_FILE, `${JSON.stringify(payload, null, 2)}\n`, "utf8")
}

/**
 * Re-run the Markdown cleaner on existing local backups (no Feishu API).
 * Useful in CI / agent VMs that lack credentials but already have .md files.
 */
function renormalizeLocalBackups(options) {
  const existing = listMarkdownFiles(BACKUP_ROOT)
  let targets = existing
  if (options.docIds.size > 0) {
    targets = existing.filter((rel) => {
      const id = rel.split("/").pop()?.replace(/\.md$/, "")
      return id != null && options.docIds.has(id)
    })
  }
  if (options.limit != null) {
    targets = targets.slice(0, options.limit)
  }

  if (targets.length === 0) {
    fail("没有可 renormalize 的本地备份（backups/docs/**/*.md）")
  }

  log(
    `backup-docs: renormalize ${targets.length} 个本地文件${options.dryRun ? " (dry-run)" : ""}`
  )

  /** @type {Array<object>} */
  const results = []
  let changed = 0

  for (const rel of targets) {
    const abs = join(BACKUP_ROOT, rel)
    const before = readFileSync(abs, "utf8")
    const after = renormalizeBackupDocument(before)
    const { meta } = parseBackupDocument(after)
    const stats = statsForBackupFile(abs, after)
    const collegeSlug =
      meta.college || rel.split("/")[0] || "unknown"
    const entry = {
      id: meta.id || rel.split("/").pop()?.replace(/\.md$/, "") || rel,
      title: meta.title || entryTitleFallback(rel),
      collegeSlug,
      collegeName: meta.collegeName,
      wikiUrl: meta.wikiUrl,
      objToken: meta.objToken,
      source: meta.source || "catalog",
      path: rel,
      status: "ok",
      imageCount: stats.imageCount,
      headingCount: stats.headingCount,
    }

    if (before !== after) {
      changed += 1
      if (!options.dryRun) {
        writeFileSync(abs, after, "utf8")
        log(`backup-docs: renormalized ${rel}`)
      } else {
        log(`backup-docs: dry-run would rewrite ${rel}`)
      }
    } else {
      log(`backup-docs: unchanged ${rel}`)
    }
    results.push(entry)
  }

  results.sort((a, b) => {
    const collegeCmp = a.collegeSlug.localeCompare(b.collegeSlug)
    if (collegeCmp !== 0) return collegeCmp
    return a.id.localeCompare(b.id)
  })

  if (!options.dryRun) {
    // Merge with any untouched backups so partial --doc runs don't wipe the index.
    const byId = new Map()
    if (existsSync(MANIFEST_FILE) && !isFullRenormalize(options)) {
      try {
        const prev = loadJson(MANIFEST_FILE)
        for (const doc of prev.docs ?? []) {
          if (doc?.id) byId.set(doc.id, doc)
        }
      } catch {
        // ignore corrupt prior manifest
      }
    }
    for (const entry of results) {
      byId.set(entry.id, entry)
    }
    const merged = [...byId.values()].sort((a, b) => {
      const collegeCmp = String(a.collegeSlug).localeCompare(String(b.collegeSlug))
      if (collegeCmp !== 0) return collegeCmp
      return String(a.id).localeCompare(String(b.id))
    })
    writeBackupReadme()
    writeManifest(merged)
  }

  log(
    `backup-docs: renormalize done changed=${changed} total=${targets.length}`
  )
}

function isFullRenormalize(options) {
  return options.limit == null && options.docIds.size === 0
}

function entryTitleFallback(rel) {
  return rel.split("/").pop()?.replace(/\.md$/, "") || rel
}

function writeBackupReadme() {
  const body = `# Feishu docs 纯文本备份

本目录由 \`pnpm backup:docs\`（\`scripts/backup-docs.mjs\`）生成。

- 来源：飞书 \`docs_ai\` \`format=markdown\`（纯文本，不下载图片 / 附件）
- 路径：\`<college-slug>/<docId>.md\`
- frontmatter 为确定性字段（无 \`syncedAt\`），内容不变则 git 无 diff
- 稳定媒体链接保留为 \`https://feishu.cn/file/<token>\`
- 清单：\`index.json\`（含 \`imageCount\` / \`headingCount\`，无时间戳）
- 清洗：去掉 Word/PPT 误缩进导致的伪代码块，收紧列表空行；保留飞书 \`file/\` 链接

本地或 CI 刷新：

\`\`\`bash
pnpm backup:docs
pnpm backup:docs -- --limit 3
pnpm backup:docs -- --doc <wikiNodeToken>
pnpm backup:docs -- --renormalize   # 不调 API，就地重跑清洗器
\`\`\`
`
  mkdirSync(BACKUP_ROOT, { recursive: true })
  writeFileSync(README_FILE, body, "utf8")
}

async function main() {
  const options = parseArgs(process.argv.slice(2))

  if (options.renormalize) {
    renormalizeLocalBackups(options)
    return
  }

  const allTargets = collectTargets()
  const targets = filterTargets(allTargets, options)

  if (targets.length === 0) {
    fail("没有可备份的文档（检查 catalog / --doc / --limit）")
  }

  const token = await tenantAccessToken()
  if (!token) {
    fail(
      "没有可用的飞书凭证：请配置 FEISHU_APP_ID+FEISHU_APP_SECRET 或 FEISHU_TENANT_ACCESS_TOKEN"
    )
  }

  log(
    `backup-docs: ${targets.length} 篇待备份（concurrency=${options.concurrency}${options.dryRun ? ", dry-run" : ""}）`
  )

  /** @type {Array<object>} */
  const results = []
  let ok = 0
  let failed = 0
  let skipped = 0

  await mapPool(targets, options.concurrency, async (doc) => {
    const rel = backupRelativePath(doc)
    try {
      await sleep(REQUEST_GAP_MS)
      const objToken = await resolveObjToken(doc, token)
      if (doc.objType && doc.objType !== "docx") {
        log(
          `backup-docs: skip ${doc.title} (${doc.id}): objType=${doc.objType}（仅备份 docx）`
        )
        skipped += 1
        results.push({
          ...doc,
          path: rel,
          status: "skipped",
          error: `unsupported objType ${doc.objType}`,
        })
        return
      }

      const markdown = await fetchMarkdown(objToken, token)
      if (options.dryRun) {
        log(
          `backup-docs: dry-run ${rel} (${markdown.length} chars raw)`
        )
        ok += 1
        results.push({ ...doc, path: rel, status: "dry-run" })
        return
      }

      writeBackupFile(doc, markdown)
      ok += 1
      results.push({
        ...doc,
        path: rel,
        status: "ok",
        imageCount: doc.imageCount ?? 0,
        headingCount: doc.headingCount ?? 0,
      })
      log(`backup-docs: wrote ${rel}`)
    } catch (error) {
      failed += 1
      const message = error instanceof Error ? error.message : String(error)
      // Never echo credentials / bearer tokens if an error string somehow includes them.
      const safe = message
        .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
        .replace(/tenant_access_token[=:]\s*\S+/gi, "tenant_access_token=[redacted]")
      log(`backup-docs: warning: ${doc.title} (${doc.id}): ${safe}`)
      results.push({
        ...doc,
        path: rel,
        status: "error",
        error: safe,
      })
    }
  })

  results.sort((a, b) => {
    const collegeCmp = a.collegeSlug.localeCompare(b.collegeSlug)
    if (collegeCmp !== 0) return collegeCmp
    return a.id.localeCompare(b.id)
  })

  if (!options.dryRun) {
    writeBackupReadme()
    writeManifest(results.filter((entry) => entry.status === "ok"))

    if (isFullBackup(options)) {
      const expected = results
        .filter((entry) => entry.status === "ok")
        .map((entry) => entry.path)
      const removed = cleanupStale(expected)
      if (removed.length > 0) {
        log(`backup-docs: removed ${removed.length} stale backup(s)`)
        for (const rel of removed) log(`  - ${rel}`)
      }
    } else {
      log(
        "backup-docs: partial run（--limit / --doc），跳过 stale 清理"
      )
    }
  }

  log(
    `backup-docs: done ok=${ok} failed=${failed} skipped=${skipped} total=${targets.length}`
  )

  if (failed > 0 && ok === 0) {
    fail("全部文档备份失败")
  }
}

const isDirectRun =
  process.argv[1] != null &&
  import.meta.url === pathToFileURL(process.argv[1]).href

if (isDirectRun) {
  main().catch((error) => {
    const message = error instanceof Error ? error.message : String(error)
    fail(message.replace(/Bearer\s+\S+/gi, "Bearer [redacted]"))
  })
}

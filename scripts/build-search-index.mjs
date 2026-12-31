#!/usr/bin/env node
/**
 * Build a compact static full-text index for ⌘K from backups/docs/**.
 *
 * Output: public/search-index.json (gitignored; regenerated on every build).
 * Lazy-fetched by the client when the command palette opens — never bundled
 * into the initial homepage JS.
 */

import { createHash } from "node:crypto"
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"

import {
  buildIndexDocument,
  buildSearchIndex,
  stripFrontmatter,
} from "./lib/search-index.mjs"

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, "..")
const BACKUP_ROOT = join(ROOT, "backups/docs")
const MANIFEST_PATH = join(BACKUP_ROOT, "index.json")
const CATALOG_PATH = join(ROOT, "lib/data/catalog.json")
const DOC_DESC_PATH = join(ROOT, "lib/data/doc-desc.json")
const CONTRIBUTIONS_PATH = join(ROOT, "lib/data/contributions.json")
const OUT_PATH = join(ROOT, "public/search-index.json")

function loadJson(path, fallback) {
  if (!existsSync(path)) return fallback
  try {
    return JSON.parse(readFileSync(path, "utf8"))
  } catch {
    return fallback
  }
}

function loadDescriptions() {
  const map = new Map()
  const docDesc = loadJson(DOC_DESC_PATH, {})
  if (docDesc && typeof docDesc === "object" && !Array.isArray(docDesc)) {
    for (const [id, value] of Object.entries(docDesc)) {
      if (typeof value === "string" && value.trim()) map.set(id, value.trim())
    }
  }

  const catalog = loadJson(CATALOG_PATH, {})
  for (const doc of catalog.docs ?? []) {
    if (doc?.id && doc.desc && !map.has(doc.id)) {
      map.set(doc.id, String(doc.desc).trim())
    }
  }

  const contributions = loadJson(CONTRIBUTIONS_PATH, { docs: [] })
  for (const doc of contributions.docs ?? []) {
    if (doc?.id && doc.desc && !map.has(doc.id)) {
      map.set(doc.id, String(doc.desc).trim())
    }
  }

  return map
}

function loadCollegeNames() {
  const map = new Map()
  const catalog = loadJson(CATALOG_PATH, {})
  for (const doc of catalog.docs ?? []) {
    if (doc?.id && doc.collegeName) map.set(doc.id, doc.collegeName)
  }
  for (const college of catalog.colleges ?? []) {
    if (college?.slug && college.name) map.set(`slug:${college.slug}`, college.name)
  }
  return map
}

function listManifestEntries() {
  const manifest = loadJson(MANIFEST_PATH, { docs: [] })
  if (Array.isArray(manifest.docs) && manifest.docs.length > 0) {
    return manifest.docs.filter((d) => d?.id && d?.path)
  }

  // Fallback: walk backups/docs/**/*.md (excludes README).
  const entries = []
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const abs = join(dir, name)
      const st = statSync(abs)
      if (st.isDirectory()) {
        walk(abs)
        continue
      }
      if (!name.endsWith(".md") || name.toLowerCase() === "readme.md") continue
      const rel = relative(BACKUP_ROOT, abs).replaceAll("\\", "/")
      const id = name.replace(/\.md$/i, "")
      const collegeSlug = rel.includes("/") ? rel.split("/")[0] : "others"
      entries.push({ id, title: id, collegeSlug, path: rel })
    }
  }
  if (existsSync(BACKUP_ROOT)) walk(BACKUP_ROOT)
  return entries
}

function main() {
  const descriptions = loadDescriptions()
  const collegeNames = loadCollegeNames()
  const entries = listManifestEntries()
  const documents = []
  let missing = 0

  for (const entry of entries) {
    const abs = join(BACKUP_ROOT, entry.path)
    if (!existsSync(abs)) {
      missing += 1
      continue
    }
    const source = readFileSync(abs, "utf8")
    const body = stripFrontmatter(source)
    const collegeName =
      collegeNames.get(entry.id) ||
      collegeNames.get(`slug:${entry.collegeSlug}`) ||
      ""

    documents.push(
      buildIndexDocument({
        id: entry.id,
        title: entry.title,
        collegeSlug: entry.collegeSlug,
        collegeName,
        description: descriptions.get(entry.id) ?? "",
        body,
      })
    )
  }

  const index = buildSearchIndex(documents)
  const json = `${JSON.stringify(index)}\n`
  const rawBytes = Buffer.byteLength(json)
  const gzipBytes = gzipSync(Buffer.from(json), { level: 9 }).length
  const sha = createHash("sha256").update(json).digest("hex").slice(0, 12)

  mkdirSync(dirname(OUT_PATH), { recursive: true })
  writeFileSync(OUT_PATH, json, "utf8")

  const summary = {
    docs: index.docCount,
    missing,
    out: relative(ROOT, OUT_PATH),
    rawBytes,
    gzipBytes,
    rawKB: Number((rawBytes / 1024).toFixed(1)),
    gzipKB: Number((gzipBytes / 1024).toFixed(1)),
    sha256_12: sha,
  }

  console.log(
    `[build-search-index] ${summary.docs} docs → ${summary.out} ` +
      `(${summary.rawKB} KB raw / ${summary.gzipKB} KB gzip)` +
      (missing ? ` · ${missing} missing files skipped` : "")
  )

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(summary))
  }

  if (index.docCount === 0) {
    console.warn(
      "[build-search-index] warning: empty index (no backups?). ⌘K will fall back to catalog title search."
    )
  }
}

main()

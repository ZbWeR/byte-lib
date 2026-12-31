import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
  MATCH_BODY,
  MATCH_DESC,
  MATCH_HEADING,
  MATCH_TITLE,
  buildIndexDocument,
  buildSearchIndex,
  extractHighlightedSnippet,
  highlightHtml,
  markdownToPlain,
  searchIndex,
  splitMarkdownSections,
  stripFrontmatter,
  tokenizeQuery,
} from "./lib/search-index.mjs"

const SAMPLE_OS = `---
title: 操作系统
id: os-demo
---

# 绪论

操作系统是管理硬件与软件资源的系统软件。

# 进程管理

## 同步与互斥

信号量（Semaphore）用于进程同步。P/V 操作保证临界区互斥。

## 死锁

死锁的四个必要条件：互斥、占有并等待、不可抢占、循环等待。
银行家算法可用于死锁避免。

# 内存管理

## 页表

页表将虚拟地址翻译为物理地址。多级页表节省空间。
`

const SAMPLE_NET = `
# 传输层

## TCP 三次握手

TCP 通过三次握手建立连接：SYN、SYN+ACK、ACK。

## TCP 拥塞控制

慢启动、拥塞避免、快重传与快恢复。

# 应用层

## DNS

域名系统将主机名解析为 IP 地址。
`

const SAMPLE_SEC = `
# Web 安全

## SQL 注入

SQL注入利用未过滤的输入拼接查询。盲注通过布尔或时间推断数据。

## SQL 盲注

当报错信息被隐藏时，攻击者使用盲注逐位探查。
`

describe("tokenizeQuery", () => {
  it("keeps Chinese phrases without spaces as one token", () => {
    assert.deepEqual(tokenizeQuery("三次握手"), ["三次握手"])
    assert.deepEqual(tokenizeQuery("死锁"), ["死锁"])
    assert.deepEqual(tokenizeQuery("页表"), ["页表"])
  })

  it("splits multi-term Chinese / English queries on whitespace", () => {
    assert.deepEqual(tokenizeQuery("TCP 拥塞控制"), ["tcp", "拥塞控制"])
    assert.deepEqual(tokenizeQuery("SQL 盲注"), ["sql", "盲注"])
    assert.deepEqual(tokenizeQuery("  傅里叶  "), ["傅里叶"])
  })
})

describe("splitMarkdownSections + buildIndexDocument", () => {
  it("strips frontmatter and groups body under headings", () => {
    const body = stripFrontmatter(SAMPLE_OS)
    const sections = splitMarkdownSections(body)
    assert.equal(sections[0]?.heading, "绪论")
    assert.match(sections[0]?.bodyMarkdown ?? "", /系统软件/)

    const doc = buildIndexDocument({
      id: "os-demo",
      title: "操作系统",
      collegeSlug: "cs",
      collegeName: "计算机学院",
      description: "覆盖进程死锁与页表",
      body,
    })

    assert.equal(doc.id, "os-demo")
    assert.equal(doc.t, "操作系统")
    assert.ok(doc.s.some((s) => s.h === "死锁" && s.b.includes("银行家算法")))
    assert.ok(doc.s.some((s) => s.h === "页表"))
    assert.equal(markdownToPlain("**粗体**与[链接](https://x)"), "粗体与链接")
  })

  it("builds a deterministic index sorted by id", () => {
    const a = buildIndexDocument({
      id: "b",
      title: "B",
      collegeSlug: "cs",
      body: "# Hi\n\nbody",
    })
    const b = buildIndexDocument({
      id: "a",
      title: "A",
      collegeSlug: "cs",
      body: "# Hi\n\nbody",
    })
    const index = buildSearchIndex([a, b])
    assert.deepEqual(
      index.docs.map((d) => d.id),
      ["a", "b"]
    )
    assert.equal(index.docCount, 2)
    assert.equal(index.v, 1)
  })
})

describe("searchIndex ranking", () => {
  const index = buildSearchIndex([
    buildIndexDocument({
      id: "os",
      title: "操作系统",
      collegeSlug: "cs",
      collegeName: "计算机学院",
      description: "期末复习：进程、内存与文件",
      body: stripFrontmatter(SAMPLE_OS),
    }),
    buildIndexDocument({
      id: "net",
      title: "计算机网络",
      collegeSlug: "cs",
      description: "自顶向下：应用层到链路层",
      body: SAMPLE_NET,
    }),
    buildIndexDocument({
      id: "sec",
      title: "网络安全",
      collegeSlug: "cs",
      description: "Web 与密码学基础",
      body: SAMPLE_SEC,
    }),
    buildIndexDocument({
      id: "marx",
      title: "马克思主义基本原理",
      collegeSlug: "general",
      description: "含剩余价值计算例题",
      body: "# 政治经济学\n\n剩余价值是工人创造的被资本家无偿占有的价值。\n",
    }),
  ])

  it("matches Chinese knowledge points without whitespace", () => {
    const deadlock = searchIndex(index, "死锁")
    assert.ok(deadlock.length >= 1)
    assert.equal(deadlock[0]?.id, "os")
    assert.equal(deadlock[0]?.kind, MATCH_HEADING)

    const pageTable = searchIndex(index, "页表")
    assert.equal(pageTable[0]?.id, "os")

    const handshake = searchIndex(index, "三次握手")
    assert.equal(handshake[0]?.id, "net")
    assert.match(handshake[0]?.matchedSection ?? "", /三次握手|TCP/)

    const surplus = searchIndex(index, "剩余价值")
    assert.equal(surplus[0]?.id, "marx")
  })

  it("matches English / mixed multi-term queries", () => {
    const tcp = searchIndex(index, "TCP")
    assert.ok(tcp.some((h) => h.id === "net"))

    const congestion = searchIndex(index, "TCP 拥塞控制")
    assert.equal(congestion[0]?.id, "net")
    assert.ok(
      congestion[0]?.kind === MATCH_HEADING ||
        congestion[0]?.snippet.includes("拥塞")
    )

    const sqli = searchIndex(index, "SQL注入")
    assert.equal(sqli[0]?.id, "sec")

    const blind = searchIndex(index, "SQL 盲注")
    assert.equal(blind[0]?.id, "sec")
  })

  it("ranks title > heading > description > body", () => {
    // Title hit should beat a body-only hit on another doc.
    const byTitle = searchIndex(index, "操作系统")
    assert.equal(byTitle[0]?.id, "os")
    assert.equal(byTitle[0]?.kind, MATCH_TITLE)

    // Heading beat body: 「死锁」is a heading on os.
    const byHeading = searchIndex(index, "死锁")
    assert.equal(byHeading[0]?.kind, MATCH_HEADING)

    // Description-only phrase (not present as a heading / body contiguous string).
    const byDesc = searchIndex(index, "剩余价值计算例题")
    assert.equal(byDesc[0]?.id, "marx")
    assert.equal(byDesc[0]?.kind, MATCH_DESC)

    // Pure body match (not in title/heading/desc of net): 慢启动
    const byBody = searchIndex(index, "慢启动")
    assert.equal(byBody[0]?.id, "net")
    assert.equal(byBody[0]?.kind, MATCH_BODY)
    assert.match(byBody[0]?.matchedSection ?? "", /拥塞控制/)
  })

  it("deduplicates to one result per document with top sections", () => {
    const hits = searchIndex(index, "TCP")
    const netHits = hits.filter((h) => h.id === "net")
    assert.equal(netHits.length, 1)
    assert.ok((netHits[0]?.sections.length ?? 0) <= 2)
  })
})

describe("highlighted snippets", () => {
  it("extracts ~60–100 chars around a match and wraps with <mark>", () => {
    const text =
      "死锁的四个必要条件：互斥、占有并等待、不可抢占、循环等待。银行家算法可用于死锁避免。"
    const { snippet, html } = extractHighlightedSnippet(text, "死锁")
    assert.ok(snippet.length >= 20)
    assert.ok(snippet.length <= 120)
    assert.match(html, /<mark>死锁<\/mark>/)
    assert.equal(html.includes("<script>"), false)
  })

  it("highlights every token in multi-term queries", () => {
    const html = highlightHtml("TCP 拥塞控制与慢启动", ["tcp", "拥塞控制"])
    assert.match(html, /<mark>TCP<\/mark>/i)
    assert.match(html, /<mark>拥塞控制<\/mark>/)
  })

  it("escapes HTML in snippet text", () => {
    const { html } = extractHighlightedSnippet(
      '使用 <script>alert(1)</script> 与 SQL注入 攻击',
      "SQL注入"
    )
    assert.ok(!html.includes("<script>"))
    assert.match(html, /&lt;script&gt;/)
    assert.match(html, /<mark>sql注入<\/mark>/i)
  })
})

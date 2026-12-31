import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  backupBodyStats,
  buildFrontmatter,
  composeBackupMarkdown,
  countFeishuFileImages,
  countMarkdownImages,
  extractHeadings,
  normalizeOutline,
  normalizeFeishuMarkdown,
  stripAccidentalProseIndent,
  stripFeishuImagesForPreview,
  tightenLooseLists,
} from "./lib/feishu-markdown.mjs"

describe("normalizeFeishuMarkdown", () => {
  it("converts <title> to an ATX heading", () => {
    const out = normalizeFeishuMarkdown("<title>计网安复习提纲</title>\n\n正文")
    assert.equal(out, "# 计网安复习提纲\n\n正文\n")
  })

  it("downgrades <callout> to a blockquote with emoji", () => {
    const out = normalizeFeishuMarkdown(
      `<callout emoji="💡" background-color="light-blue">这是重点提示</callout>`
    )
    assert.match(out, /^> 💡 这是重点提示\n$/)
  })

  it("flattens <grid>/<column> into sequential sections", () => {
    const out = normalizeFeishuMarkdown(`<grid cols="2">
<column width="50">左栏内容</column>
<column width="50">右栏内容</column>
</grid>`)
    assert.match(out, /左栏内容/)
    assert.match(out, /右栏内容/)
    assert.ok(!out.includes("<grid"))
    assert.ok(!out.includes("<column"))
    const leftAt = out.indexOf("左栏内容")
    const rightAt = out.indexOf("右栏内容")
    assert.ok(leftAt < rightAt)
  })

  it("renders <source> and <cite> as readable prose", () => {
    const out = normalizeFeishuMarkdown(
      `引用结束<source>斯托林斯《密码编码学》</source>详见<cite>第4章</cite>。`
    )
    assert.match(out, /—— 斯托林斯《密码编码学》/)
    assert.match(out, /（第4章）/)
    assert.ok(!out.includes("<source"))
    assert.ok(!out.includes("<cite"))
  })

  it("preserves fenced code blocks with Feishu-looking tags inside", () => {
    const input = `示例：

\`\`\`xml
<title>不要改我</title>
<callout>still code</callout>
\`\`\`

后面正文`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /```xml\n<title>不要改我<\/title>\n<callout>still code<\/callout>\n```/)
    assert.match(out, /后面正文/)
  })

  it("preserves display and inline math", () => {
    const input = `公式：

$$
E = mc^2
$$

行内 $a_i$ 与 \\(b_j\\) 保持原样。`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /\$\$\nE = mc\^2\n\$\$/)
    assert.match(out, /\$a_i\$/)
    assert.match(out, /\\\(b_j\\\)/)
  })

  it("preserves nested lists", () => {
    const input = `- 一级
  - 二级
    - 三级
1. 有序
   1. 嵌套`
    const out = normalizeFeishuMarkdown(input)
    assert.equal(out.trim(), input.trim())
  })

  it("preserves HTML tables with merged cells", () => {
    const table = `<table>
<tr><td rowspan="2">合并</td><td>A</td></tr>
<tr><td colspan="1">B</td></tr>
</table>`
    const out = normalizeFeishuMarkdown(`前文\n\n${table}\n\n后文`)
    assert.ok(out.includes(table))
    assert.match(out, /前文/)
    assert.match(out, /后文/)
  })

  it("keeps stable feishu.cn file links and attachment refs", () => {
    const input = `见图 ![图1](https://feishu.cn/file/boxcnABCDEF) 与 [附件](https://feishu.cn/file/boxcnXYZ)。`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /https:\/\/feishu\.cn\/file\/boxcnABCDEF/)
    assert.match(out, /https:\/\/feishu\.cn\/file\/boxcnXYZ/)
  })

  it("strips unknown Feishu wrappers without losing content", () => {
    const out = normalizeFeishuMarkdown(
      `<view><text>可见文本</text></view>`
    )
    assert.equal(out.trim(), "可见文本")
  })

  it("strips accidental 4+ space / full-width indents on prose", () => {
    const input = [
      "正常段落",
      "",
      "      霍尔三维结构是将系统工程整个活动过程分为七个阶段。",
      "",
      "　                           S={E，R}",
      "",
      "    由此可知，要素与关系缺一不可。",
      "",
    ].join("\n")
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /^霍尔三维结构/m)
    assert.match(out, /^S=\{E，R\}$/m)
    assert.match(out, /^由此可知/m)
    assert.ok(!/^ {4,}/m.test(out))
    assert.ok(!out.includes("\u3000"))
  })

  it("preserves nested list indentation while stripping prose indents", () => {
    const input = `- 一级
  - 二级
    - 三级

      这段误缩进散文不该变代码块
`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /^- 一级$/m)
    assert.match(out, /^ {2}- 二级$/m)
    assert.match(out, /^ {4}- 三级$/m)
    assert.match(out, /^这段误缩进散文不该变代码块$/m)
  })

  it("preserves fenced code indentation when stripping prose indents", () => {
    const input = `前文

\`\`\`js
    const indented = true
\`\`\`

      误缩进正文
`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /```js\n    const indented = true\n```/)
    assert.match(out, /^误缩进正文$/m)
  })

  it("tightens blank lines between nested list items", () => {
    const input = `- 用户接口

  - 命令接口

    - 具体说明

下一段落
`
    const out = normalizeFeishuMarkdown(input)
    assert.equal(
      out.trim(),
      [
        "- 用户接口",
        "  - 命令接口",
        "    - 具体说明",
        "",
        "下一段落",
      ].join("\n")
    )
  })

  it("keeps a blank line between a list and following prose", () => {
    const input = `- 条目甲
- 条目乙

这是列表后的段落。
`
    const out = normalizeFeishuMarkdown(input)
    assert.match(out, /- 条目乙\n\n这是列表后的段落。/)
  })
})

describe("stripAccidentalProseIndent / tightenLooseLists", () => {
  it("does not touch short indents under 4 spaces on prose", () => {
    const input = "  两空格开头\n"
    assert.equal(stripAccidentalProseIndent(input), input)
  })

  it("does not collapse blank lines outside lists", () => {
    const input = "一段\n\n\n二段\n"
    assert.equal(tightenLooseLists(input), input)
  })
})

describe("images / headings stats", () => {
  it("counts markdown and feishu file images", () => {
    const md = [
      "见图 ![](https://feishu.cn/file/boxcnA)",
      "![下方](https://feishu.cn/file/boxcnB)",
      "外链 ![ok](https://example.com/a.png)",
    ].join("\n")
    assert.equal(countMarkdownImages(md), 3)
    assert.equal(countFeishuFileImages(md), 2)
  })

  it("extracts H1/H2/H3 with stable CJK slugs", () => {
    const md = `# 第一章 绪论

## 1.1 引言

### T型人才

## 1.1 引言

正文`
    const headings = extractHeadings(md)
    assert.deepEqual(
      headings.map((h) => [h.level, h.text, h.slug]),
      [
        [1, "第一章 绪论", "第一章-绪论"],
        [2, "1.1 引言", "1-1-引言"],
        [3, "T型人才", "t型人才"],
        [2, "1.1 引言", "1-1-引言-1"],
      ]
    )
  })

  it("backupBodyStats reports imageCount and headingCount", () => {
    const doc = `---
title: demo
id: abc
college: cs
---

# 章一

## 节一

# 章二

![](https://feishu.cn/file/token1)
`
    const stats = backupBodyStats(doc)
    assert.equal(stats.imageCount, 1)
    // Adaptive outline keeps both H1 chapters + the H2 subsection.
    assert.equal(stats.headingCount, 3)
  })

  it("normalizeOutline maps H3/H4 body after a lone H1 title", () => {
    const headings = extractHeadings(`# 课名

### 章一

#### 1.1
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text]),
      [
        [1, "章一"],
        [2, "1.1"],
      ]
    )
  })

  it("stripFeishuImagesForPreview drops broken embeds and adds a note", () => {
    const md = `前言

![](https://feishu.cn/file/boxcnX)

后文 ![外](https://example.com/x.png)
`
    const { markdown, imageCount } = stripFeishuImagesForPreview(md)
    assert.equal(imageCount, 1)
    assert.ok(!markdown.includes("feishu.cn/file"))
    assert.match(markdown, /含 1 张配图\/公式截图/)
    assert.match(markdown, /!\[外]\(https:\/\/example\.com\/x\.png\)/)
  })
})

describe("buildFrontmatter / composeBackupMarkdown", () => {
  it("emits deterministic YAML without syncedAt", () => {
    const fm = buildFrontmatter({
      title: "毛概丨2024",
      id: "AvegwG453ik0AUkph1hcjz2Gnog",
      collegeSlug: "general",
      collegeName: "公共必修课",
      wikiUrl: "https://my.feishu.cn/wiki/AvegwG453ik0AUkph1hcjz2Gnog",
      objToken: "N3rddIxMUoEE4qx64Stc5izEnMg",
      objType: "docx",
      source: "catalog",
    })
    assert.ok(fm.startsWith("---\n"))
    assert.ok(fm.includes("title:"))
    assert.ok(fm.includes("id: AvegwG453ik0AUkph1hcjz2Gnog"))
    assert.ok(!fm.includes("syncedAt"))
  })

  it("quotes titles that contain YAML-significant characters", () => {
    const fm = buildFrontmatter({
      title: "电子&集电：导论",
      id: "abc",
      collegeSlug: "microelectronics",
    })
    assert.match(fm, /title: "电子&集电：导论"/)
  })

  it("composes frontmatter + normalized body and dedupes repeated H1", () => {
    const out = composeBackupMarkdown(
      "<title>同一标题</title>\n\n第一段",
      {
        title: "同一标题",
        id: "id1",
        collegeSlug: "cs",
        source: "catalog",
      }
    )
    assert.ok(out.startsWith("---\n"))
    assert.equal((out.match(/^# 同一标题$/gm) || []).length, 0)
    assert.match(out, /第一段/)
  })
})

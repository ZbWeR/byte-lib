import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  buildFrontmatter,
  composeBackupMarkdown,
  normalizeFeishuMarkdown,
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

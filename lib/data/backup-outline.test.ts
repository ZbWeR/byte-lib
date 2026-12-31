import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
  extractBackupHeadings,
  normalizeOutline,
} from "./backup-outline.ts"

describe("extractBackupHeadings", () => {
  it("captures H1–H6 and skips fenced code", () => {
    const md = `# Title

## A

### B

#### C

\`\`\`md
# not a heading
\`\`\`

##### D
###### E
`
    const headings = extractBackupHeadings(md)
    assert.deepEqual(
      headings.map((h) => [h.level, h.text]),
      [
        [1, "Title"],
        [2, "A"],
        [3, "B"],
        [4, "C"],
        [5, "D"],
        [6, "E"],
      ]
    )
  })
})

describe("normalizeOutline", () => {
  it("maps standard H1/H2/H3 to H1→1, H2→2 (drops H3)", () => {
    const headings = extractBackupHeadings(`# 章一

## 1.1

### 细节

## 1.2

# 章二
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text, h.rawLevel]),
      [
        [1, "章一", 1],
        [2, "1.1", 2],
        [2, "1.2", 2],
        [1, "章二", 1],
      ]
    )
  })

  it("maps H3/H4/H5-only docs to H3→1, H4→2", () => {
    const headings = extractBackupHeadings(`### 第一章

#### 1.1 引言

##### 忽略的更深层

#### 1.2 概述

### 第二章
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text, h.rawLevel]),
      [
        [1, "第一章", 3],
        [2, "1.1 引言", 4],
        [2, "1.2 概述", 4],
        [1, "第二章", 3],
      ]
    )
  })

  it("strips a lone leading H1 then maps H3→1, H4→2", () => {
    const headings = extractBackupHeadings(`# 课程名

### 第一章

#### 1.1

### 第二章

#### 2.1
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text, h.rawLevel]),
      [
        [1, "第一章", 3],
        [2, "1.1", 4],
        [1, "第二章", 3],
        [2, "2.1", 4],
      ]
    )
  })

  it("maps single-depth H3-only docs to level 1", () => {
    const headings = extractBackupHeadings(`### 甲

### 乙

### 丙
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text, h.rawLevel]),
      [
        [1, "甲", 3],
        [1, "乙", 3],
        [1, "丙", 3],
      ]
    )
  })

  it("returns empty outline when there are no headings", () => {
    assert.deepEqual(normalizeOutline([]), [])
    assert.deepEqual(normalizeOutline(extractBackupHeadings("只有正文，没有标题。\n")), [])
  })

  it("absorbs a third depth when the top two depths are sparse", () => {
    // Lone H1 title is stripped first; remaining H3+H4 are sparse (2 items),
    // so H5 is absorbed into the subsection tier.
    const headings = extractBackupHeadings(`# Course Title

### OnlyChapter

#### OnlySection

##### A

##### B

##### C
`)
    const outline = normalizeOutline(headings)
    assert.deepEqual(
      outline.map((h) => [h.level, h.text, h.rawLevel]),
      [
        [1, "OnlyChapter", 3],
        [2, "OnlySection", 4],
        [2, "A", 5],
        [2, "B", 5],
        [2, "C", 5],
      ]
    )
  })
})

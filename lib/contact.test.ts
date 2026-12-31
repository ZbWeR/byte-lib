import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
  DOC_FEEDBACK_TEMPLATE,
  DOC_SUBMISSION_TEMPLATE,
  DOC_SUBMISSION_URL,
  FRIENDS_APPLY_URL,
  docFeedbackUrl,
  ZBWER_INVITE,
  ZBWER_NAME,
} from "./contact.ts"

describe("contact helpers", () => {
  it("keeps maintainer contact public and Feishu-only", () => {
    assert.equal(ZBWER_NAME, "zbwer")
    assert.match(ZBWER_INVITE, /^https:\/\/www\.feishu\.cn\//)
  })

  it("builds a prefilled doc feedback issue URL", () => {
    const url = docFeedbackUrl({
      docName: "操作系统",
      college: "计算机学院",
    })
    const parsed = new URL(url)
    assert.equal(parsed.origin + parsed.pathname, "https://github.com/ZbWeR/byte-lib/issues/new")
    assert.equal(parsed.searchParams.get("template"), DOC_FEEDBACK_TEMPLATE)
    assert.equal(parsed.searchParams.get("title"), "[文档反馈] 操作系统")
    assert.equal(parsed.searchParams.get("doc-name"), "操作系统")
    assert.equal(parsed.searchParams.get("college"), "计算机学院")
  })

  it("exposes submission and friend-link templates", () => {
    assert.match(DOC_SUBMISSION_URL, new RegExp(`template=${DOC_SUBMISSION_TEMPLATE}`))
    assert.match(FRIENDS_APPLY_URL, /template=friend-link\.yml/)
  })
})

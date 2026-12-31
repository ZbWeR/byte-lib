import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
  getSearchIndexSnapshot,
  resetSearchIndexCache,
} from "./search-fulltext.ts"

describe("getSearchIndexSnapshot", () => {
  it("returns a stable Object.is identity across reads", () => {
    resetSearchIndexCache()
    const a = getSearchIndexSnapshot()
    const b = getSearchIndexSnapshot()
    assert.equal(a, b)
    assert.equal(a.status, "idle")
    assert.equal(a.index, null)
  })
})

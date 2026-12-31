import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { parseArgs } from "./backup-docs.mjs"

describe("parseArgs", () => {
  it("ignores a standalone -- separator from npm/pnpm", () => {
    const options = parseArgs(["--", "--limit", "3", "--dry-run"])
    assert.equal(options.limit, 3)
    assert.equal(options.dryRun, true)
    assert.equal(options.docIds.size, 0)
  })

  it("parses flags without a leading -- separator", () => {
    const options = parseArgs(["--limit", "1", "--dry-run", "--doc", "abc"])
    assert.equal(options.limit, 1)
    assert.equal(options.dryRun, true)
    assert.deepEqual([...options.docIds], ["abc"])
  })

  it("accepts --limit=N form after a standalone --", () => {
    const options = parseArgs(["--", "--limit=2"])
    assert.equal(options.limit, 2)
  })

  it("parses --renormalize", () => {
    const options = parseArgs(["--renormalize", "--dry-run"])
    assert.equal(options.renormalize, true)
    assert.equal(options.dryRun, true)
  })
})

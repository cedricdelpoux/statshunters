import {afterEach, beforeEach, expect, test, vi} from "vitest"

import {fetchStatshunters} from "../lib/fetch-statshunters.js"

const data = {
  tiles: [
    {x: 0, y: 0},
    {x: 7, y: 7},
  ],
  square: {x1: 0, y1: 0, x2: 1, y2: 1},
  cluster: [{x: 2, y: 0}],
  restCluster: [],
}

const logger = {info: vi.fn(), warn: vi.fn(), error: vi.fn()}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(data))
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

test("fetches the tiles of the account", async () => {
  const result = await fetchStatshunters({apiKey: "key", logger})

  expect(result.tilesCount).toBe(2)
  expect(result.squareSize).toBe(2)
  expect(result.square).toHaveLength(4)
  expect(result.cluster).toEqual([{x: 2, y: 0}])
  expect(result.rest).toEqual([{x: 7, y: 7}])
})

test("fetches again on every call", async () => {
  await fetchStatshunters({apiKey: "key", logger})
  await fetchStatshunters({apiKey: "key", logger})

  expect(fetch).toHaveBeenCalledTimes(2)
})

test("requires the API key", async () => {
  await expect(fetchStatshunters({logger})).rejects.toThrow(
    "API key is missing"
  )
})

test("logs only in debug mode, never the key", async () => {
  await fetchStatshunters({apiKey: "key", logger})
  expect(logger.info).not.toHaveBeenCalled()

  await fetchStatshunters({apiKey: "key", logger, debug: true})
  expect(logger.info).toHaveBeenCalledTimes(1)
  expect(logger.info.mock.calls[0][0]).not.toContain("key")
})

import {afterEach, expect, test, vi} from "vitest"

import {fetchTiles} from "../lib/api.js"

const data = {tiles: [], square: {x1: 0, y1: 0, x2: 0, y2: 0}, cluster: []}

afterEach(() => {
  vi.unstubAllGlobals()
})

test("fetches the tiles of the account", async () => {
  const fetch = vi.fn(async () => Response.json(data))

  vi.stubGlobal("fetch", fetch)

  expect(await fetchTiles("key/1")).toEqual(data)
  expect(fetch).toHaveBeenCalledWith(
    "https://www.statshunters.com/api/key%2F1/tiles"
  )
})

test("explains an unknown key without printing it", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("", {status: 404}))
  )

  const error = await fetchTiles("secret").catch((e) => e)

  expect(error.message).toContain("does not know this API key")
  expect(error.message).not.toContain("secret")
})

test("reports the status of another failure", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("", {status: 503}))
  )

  await expect(fetchTiles("key")).rejects.toThrow("answered 503")
})

test("reports an unreachable service without the URL", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      throw new TypeError("fetch failed", {cause: {code: "ENOTFOUND"}})
    })
  )

  const error = await fetchTiles("secret").catch((e) => e)

  expect(error.message).toBe("StatsHunters is unreachable: ENOTFOUND")
})

test("refuses an unknown format", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({hello: "world"}))
  )

  await expect(fetchTiles("key")).rejects.toThrow("unknown format")
})

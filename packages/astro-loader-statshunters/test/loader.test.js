import {beforeEach, expect, test, vi} from "vitest"

import {fetchStatshunters} from "statshunters"

import {statshuntersLoader} from "../index.js"

vi.mock("statshunters", () => ({fetchStatshunters: vi.fn()}))

const createStore = () => {
  const map = new Map()

  return {
    get: (id) => map.get(id),
    set: vi.fn((entry) => map.set(entry.id, entry)),
    keys: () => [...map.keys()],
  }
}

const createContext = (store = createStore()) => ({
  store,
  parseData: vi.fn(async ({data}) => data),
  generateDigest: vi.fn((data) => JSON.stringify(data)),
  logger: {info: vi.fn(), warn: vi.fn(), error: vi.fn()},
  config: {root: new URL("file:///site/")},
})

beforeEach(() => {
  vi.clearAllMocks()
  fetchStatshunters.mockResolvedValue({
    square: [{x: 1, y: 1}],
    cluster: [{x: 2, y: 1}],
    rest: [{x: 9, y: 9}],
    squareSize: 1,
    tilesCount: 3,
  })
})

test("fetches the tiles with the options", async () => {
  await statshuntersLoader({apiKey: "key"}).load(createContext())

  expect(fetchStatshunters).toHaveBeenCalledWith({
    apiKey: "key",
    logger: expect.objectContaining({info: expect.any(Function)}),
  })
})

test("stores the tiles as a single entry", async () => {
  const context = createContext()

  await statshuntersLoader({apiKey: "key"}).load(context)

  expect(context.store.keys()).toEqual(["statshunters"])
  expect(context.store.get("statshunters").data).toEqual({
    square: [{x: 1, y: 1}],
    cluster: [{x: 2, y: 1}],
    rest: [{x: 9, y: 9}],
    squareSize: 1,
  })
})

test("leaves the entry when the tiles did not change", async () => {
  const context = createContext()

  await statshuntersLoader({apiKey: "key"}).load(context)
  context.store.set.mockClear()
  await statshuntersLoader({apiKey: "key"}).load(context)

  expect(context.store.set).not.toHaveBeenCalled()
})

test("forwards the messages of the sync to the Astro logger", async () => {
  const context = createContext()

  await statshuntersLoader({apiKey: "key"}).load(context)
  fetchStatshunters.mock.calls[0][0].logger.warn("careful")

  expect(context.logger.warn).toHaveBeenCalledWith("careful")
})

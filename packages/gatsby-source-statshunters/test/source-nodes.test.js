import {createRequire} from "node:module"

import {afterEach, beforeEach, describe, expect, it, vi} from "vitest"

const require = createRequire(import.meta.url)
const {createSchemaCustomization, sourceNodes} = require("../gatsby-node.js")

const RESPONSE = {
  tiles: [
    {x: 8000, y: 6000},
    {x: 8001, y: 6000},
    {x: 8100, y: 6100},
  ],
  square: {x1: 8000, y1: 6000, x2: 8001, y2: 6001},
  cluster: [
    {x: 8000, y: 6000},
    {x: 8002, y: 6000},
  ],
  restCluster: [{x: 8003, y: 6000}],
}

const createApi = () => ({
  actions: {createNode: vi.fn()},
  createContentDigest: (value) => `digest-${Object.keys(value).join()}`,
  createNodeId: (value) => `node-${value}`,
  reporter: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    panic: vi.fn(),
    activityTimer: () => ({start: vi.fn(), end: vi.fn()}),
  },
})

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(RESPONSE))
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("createSchemaCustomization", () => {
  it("declares the StatsHunters type", () => {
    const createTypes = vi.fn()

    createSchemaCustomization({actions: {createTypes}})

    expect(createTypes.mock.calls[0][0]).toContain(
      "type StatsHunters implements Node @dontInfer"
    )
  })
})

describe("sourceNodes", () => {
  it("creates one StatsHunters node with the tiles as rings", async () => {
    const api = createApi()

    await sourceNodes(api, {api_key: "key"})

    expect(api.reporter.panic).not.toHaveBeenCalled()
    expect(api.actions.createNode).toHaveBeenCalledTimes(1)

    const [node] = api.actions.createNode.mock.calls[0]

    expect(node.id).toBe("node-StatsHunters")
    expect(node.internal.type).toBe("StatsHunters")
    expect(node.square).toHaveLength(4)
    expect(node.cluster).toHaveLength(2)
    expect(node.tiles).toHaveLength(1)
    expect(node.square[0]).toHaveLength(5)
    expect(node.square[0][0]).toHaveLength(2)
  })

  it("does nothing without an API key", async () => {
    const api = createApi()

    await sourceNodes(api, {})
    await sourceNodes(api)

    expect(api.actions.createNode).not.toHaveBeenCalled()
    expect(fetch).not.toHaveBeenCalled()
  })

  it("panics with the message of the failure", async () => {
    const api = createApi()

    fetch.mockResolvedValue(new Response("", {status: 404}))

    await sourceNodes(api, {api_key: "secret"})

    expect(api.reporter.panic).toHaveBeenCalledWith(
      expect.stringContaining("does not know this API key")
    )
    expect(api.reporter.panic.mock.calls[0][0]).not.toContain("secret")
  })
})

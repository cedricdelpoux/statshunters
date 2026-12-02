import {mkdtemp, readFile, rm} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {beforeEach, expect, test, vi} from "vitest"

import {runCli} from "../lib/cli.js"
import {fetchStatshunters} from "../lib/fetch-statshunters.js"

vi.mock("../lib/fetch-statshunters.js", () => ({fetchStatshunters: vi.fn()}))

const logger = {info: vi.fn(), warn: vi.fn(), error: vi.fn()}
const tiles = {
  tilesCount: 10,
  square: [{}, {}, {}, {}],
  squareSize: 2,
  cluster: [{}],
  rest: [],
}

beforeEach(() => {
  vi.clearAllMocks()
  fetchStatshunters.mockResolvedValue(tiles)
})

test("fetches with the options it is given", async () => {
  await runCli(["--api-key", "key", "--debug"], {env: {}, logger})

  expect(fetchStatshunters).toHaveBeenCalledWith({
    logger,
    apiKey: "key",
    debug: true,
  })
  expect(logger.info).toHaveBeenCalledWith(
    "10 tiles, a square of 2 (4 tiles) and 1 tiles in the cluster"
  )
})

test("reads the key from the environment", async () => {
  await runCli([], {env: {STATSHUNTERS_KEY: "env-key"}, logger})

  expect(fetchStatshunters).toHaveBeenCalledWith(
    expect.objectContaining({apiKey: "env-key"})
  )
})

test("writes the tiles as JSON", async () => {
  const directory = await mkdtemp(join(tmpdir(), "sh-cli-"))
  const out = join(directory, "nested", "tiles.json")

  try {
    await runCli(["--out", out], {env: {STATSHUNTERS_KEY: "k"}, logger})

    expect(JSON.parse(await readFile(out, "utf8"))).toEqual(tiles)
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})

test("prints the usage", async () => {
  await runCli(["--help"], {env: {}, logger})

  expect(fetchStatshunters).not.toHaveBeenCalled()
  expect(logger.info).toHaveBeenCalledWith(
    expect.stringContaining("Usage: statshunters")
  )
})

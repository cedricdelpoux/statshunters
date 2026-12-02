import {mkdtemp, readFile, rm} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {afterEach, beforeEach, expect, test, vi} from "vitest"

vi.mock("statshunters", () => ({fetchStatshunters: vi.fn()}))

let directory
let dataFile
let fetchStatshunters
let withStatshunters

const sleep = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

beforeEach(async () => {
  // The config fetches once per process: every test needs a fresh module
  vi.resetModules()
  ;({fetchStatshunters} = await import("statshunters"))
  ;({withStatshunters} = await import("../index.js"))
  vi.spyOn(console, "log").mockImplementation(() => {})
  delete process.env.NEXT_STATSHUNTERS_SYNCED
  directory = await mkdtemp(join(tmpdir(), "next-statshunters-"))
  dataFile = join(directory, "data", "tiles.json")
  fetchStatshunters.mockResolvedValue({square: [], tilesCount: 3})
})

afterEach(async () => {
  vi.restoreAllMocks()
  await rm(directory, {recursive: true, force: true})
})

test("fetches when the dev server starts and writes the tiles", async () => {
  await withStatshunters({}, {apiKey: "key", dataFile})(
    "phase-development-server",
    {}
  )

  expect(fetchStatshunters).toHaveBeenCalledWith(
    expect.objectContaining({apiKey: "key", logger: expect.any(Object)})
  )
  expect(JSON.parse(await readFile(dataFile, "utf8"))).toEqual({
    square: [],
    tilesCount: 3,
  })
})

test("does not fetch for another phase", async () => {
  await withStatshunters({}, {apiKey: "key", dataFile})(
    "phase-production-server",
    {}
  )

  expect(fetchStatshunters).not.toHaveBeenCalled()
})

test("fetches once for the workers that load the config again", async () => {
  const options = {apiKey: "key", dataFile}

  await withStatshunters({}, options)("phase-production-build", {})
  await sleep(0)
  await withStatshunters({}, options)("phase-production-build", {})

  expect(fetchStatshunters).toHaveBeenCalledTimes(1)
})

test("returns the config it wraps", async () => {
  const nextConfig = {reactStrictMode: true}
  const options = {apiKey: "key", dataFile}

  expect(
    await withStatshunters(nextConfig, options)("phase-production-server", {})
  ).toBe(nextConfig)
  expect(
    await withStatshunters((phase) => ({phase}), options)(
      "phase-production-server",
      {}
    )
  ).toEqual({phase: "phase-production-server"})
})

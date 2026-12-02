import {mkdtemp, rm, writeFile} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {afterEach, beforeEach, expect, test} from "vitest"

import {getStatshunters} from "../lib/tiles.js"

let directory

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "next-sh-"))
})

afterEach(async () => {
  delete process.env.NEXT_STATSHUNTERS_OPTIONS
  await rm(directory, {recursive: true, force: true})
})

test("reads the tiles of the given file", async () => {
  const dataFile = join(directory, "tiles.json")

  await writeFile(dataFile, JSON.stringify({square: [{x: 1, y: 2}]}))

  expect(await getStatshunters({dataFile})).toEqual({square: [{x: 1, y: 2}]})
})

test("reads the file the config pointed to", async () => {
  const dataFile = join(directory, "tiles.json")

  await writeFile(dataFile, JSON.stringify({rest: []}))
  process.env.NEXT_STATSHUNTERS_OPTIONS = JSON.stringify({dataFile})

  expect(await getStatshunters()).toEqual({rest: []})
})

test("asks for withStatshunters when the file is missing", async () => {
  await expect(
    getStatshunters({dataFile: join(directory, "missing.json")})
  ).rejects.toThrow("withStatshunters()")
})

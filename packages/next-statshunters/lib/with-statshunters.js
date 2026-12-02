import {mkdir, writeFile} from "node:fs/promises"
import {dirname, resolve} from "node:path"

import {fetchStatshunters} from "statshunters"

import {DEFAULT_PATHS, setPaths} from "./options.js"

const SYNC_PHASES = ["phase-development-server", "phase-production-build"]
const SYNCED_ENV_NAME = "NEXT_STATSHUNTERS_SYNCED"

const logger = {
  info: (message) => console.log(`statshunters: ${message}`),
  warn: (message) => console.warn(`statshunters: ${message}`),
  error: (message) => console.error(`statshunters: ${message}`),
}

/** @param {import("./options.js").Options} settings */
const fetchTiles = async ({dataFile, ...options}) => {
  const tiles = await fetchStatshunters({...options, logger})
  const file = resolve(dataFile)

  await mkdir(dirname(file), {recursive: true})
  await writeFile(file, JSON.stringify(tiles))
  logger.info(`${tiles.tilesCount} tiles fetched in ${dataFile}`)
}

let syncing

/**
 * Wrap a Next.js config so that the tiles are fetched once when `next dev` or
 * `next build` starts.
 *
 * @param {object | ((phase: string, context: object) => object | Promise<object>)} nextConfig
 * @param {import("./options.js").Options} options
 */
export const withStatshunters = (nextConfig = {}, options) => {
  const settings = {...DEFAULT_PATHS, ...options}

  return async (phase, context) => {
    setPaths(settings)

    // Next loads the config again in its workers, which inherit the environment
    const isSynced = syncing || process.env[SYNCED_ENV_NAME]

    if (SYNC_PHASES.includes(phase) && !isSynced) {
      process.env[SYNCED_ENV_NAME] = "1"
      syncing = fetchTiles(settings)
    }
    await syncing

    return typeof nextConfig === "function"
      ? nextConfig(phase, context)
      : nextConfig
  }
}

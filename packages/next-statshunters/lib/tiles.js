import {readFile} from "node:fs/promises"
import {resolve} from "node:path"

import {resolvePaths} from "./options.js"

/**
 * @typedef {import("./options.js").PathOptions} PathOptions
 * @typedef {import("statshunters").StatshuntersTiles} StatshuntersTiles
 */

/**
 * The tiles fetched when `next dev` or `next build` started: the explorer
 * square, the cluster around it and the rest, as `{x, y}` tiles of zoom 14.
 *
 * @param {PathOptions} [paths]
 * @returns {Promise<StatshuntersTiles>}
 */
export const getStatshunters = async (paths) => {
  const {dataFile} = resolvePaths(paths)

  try {
    return JSON.parse(
      await readFile(resolve(/*turbopackIgnore: true*/ dataFile), "utf8")
    )
  } catch (e) {
    if (e.code === "ENOENT") {
      throw new Error(
        `${dataFile} does not exist: wrap the Next.js config with withStatshunters()`,
        {cause: e}
      )
    }

    throw e
  }
}

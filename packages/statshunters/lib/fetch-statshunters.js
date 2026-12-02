import {fetchTiles} from "./api.js"
import {splitTiles} from "./tiles.js"

/**
 * @typedef {object} StatshuntersTiles
 * @property {import("./tiles.js").Tile[]} square The tiles of the largest fully covered square
 * @property {import("./tiles.js").Tile[]} cluster The tiles of the cluster around the square
 * @property {import("./tiles.js").Tile[]} rest The other visited tiles
 * @property {number} squareSize The side of the square, in tiles
 * @property {number} tilesCount The number of visited tiles
 */

/**
 * Fetch the explorer tiles of a StatsHunters account. Everything is fetched
 * again on every call: nothing is kept between two runs.
 *
 * @param {import("./options.js").FetchOptions} options
 * @returns {Promise<StatshuntersTiles>}
 */
export async function fetchStatshunters({
  apiKey,
  debug = false,
  logger = console,
}) {
  if (!apiKey) {
    throw new Error(
      "The StatsHunters API key is missing: copy it from https://www.statshunters.com/settings"
    )
  }

  const data = await fetchTiles(apiKey)
  const tiles = {...splitTiles(data), tilesCount: data.tiles.length}

  if (debug) {
    logger.info(
      `${tiles.tilesCount} tiles, a square of ${tiles.squareSize}, ` +
        `${tiles.cluster.length} in the cluster`
    )
  }

  return tiles
}

/**
 * @typedef {import("./lib/options.js").FetchOptions} Options
 * @typedef {import("./lib/options.js").Logger} Logger
 * @typedef {import("./lib/tiles.js").Tile} Tile
 * @typedef {import("./lib/fetch-statshunters.js").StatshuntersTiles} StatshuntersTiles
 */

export {fetchStatshunters} from "./lib/fetch-statshunters.js"
export {
  getTilesFromSquare,
  splitTiles,
  tileToCoords,
  xToLng,
  yToLat,
} from "./lib/tiles.js"

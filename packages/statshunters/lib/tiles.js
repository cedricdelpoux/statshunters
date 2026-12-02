/**
 * @typedef {{x: number, y: number}} Tile A map tile of the zoom level 14
 * @typedef {{x1: number, y1: number, x2: number, y2: number}} SquareBounds
 */

export const ZOOM = 14

const tileCount = 2 ** ZOOM

/** @param {number} x */
export const xToLng = (x) => (x / tileCount) * 360 - 180

/** @param {number} y */
export const yToLat = (y) => {
  const n = Math.PI - (2 * Math.PI * y) / tileCount

  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)))
}

/**
 * The closed ring of `[lng, lat]` corners of a tile.
 *
 * @param {Tile} tile
 * @returns {number[][]}
 */
export const tileToCoords = ({x, y}) => {
  const topLat = yToLat(y)
  const topLng = xToLng(x)
  const bottomLat = yToLat(y + 1)
  const bottomLng = xToLng(x + 1)

  return [
    [bottomLng, bottomLat],
    [bottomLng, topLat],
    [topLng, topLat],
    [topLng, bottomLat],
    [bottomLng, bottomLat],
  ]
}

/**
 * Every tile of the explorer square.
 *
 * @param {SquareBounds} square
 * @returns {Tile[]}
 */
export const getTilesFromSquare = ({x1, y1, x2, y2}) => {
  const tiles = []

  for (let x = x1; x <= x2; x++) {
    for (let y = y1; y <= y2; y++) {
      tiles.push({x, y})
    }
  }

  return tiles
}

const toKey = ({x, y}) => `${x},${y}`

/**
 * Tiles that are not in any of the given lists.
 *
 * @param {Tile[]} tiles
 * @param {Tile[][]} excluded
 */
const without = (tiles, ...excluded) => {
  const keys = new Set(excluded.flat().map(toKey))

  return tiles.filter((tile) => !keys.has(toKey(tile)))
}

/**
 * Split what StatsHunters returns into the explorer square, the cluster around
 * it and the rest of the visited tiles. A tile belongs to one part only.
 *
 * @param {{tiles: Tile[], square: SquareBounds, cluster: Tile[], restCluster?: Tile[]}} data
 */
export const splitTiles = ({tiles, square, cluster, restCluster = []}) => {
  const squareTiles = getTilesFromSquare(square)
  const allCluster = [...cluster, ...restCluster]

  return {
    square: squareTiles,
    cluster: without(allCluster, squareTiles),
    rest: without(tiles, allCluster, squareTiles),
    squareSize: square.x2 - square.x1 + 1,
  }
}

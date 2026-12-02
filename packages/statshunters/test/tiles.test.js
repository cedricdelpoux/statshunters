import {expect, test} from "vitest"

import {
  getTilesFromSquare,
  splitTiles,
  tileToCoords,
  xToLng,
  yToLat,
} from "../lib/tiles.js"

test("converts tile edges to coordinates at zoom 14", () => {
  expect(xToLng(0)).toBe(-180)
  expect(xToLng(8192)).toBe(0)
  expect(yToLat(8192)).toBeCloseTo(0)
  expect(yToLat(0)).toBeCloseTo(85.0511, 3)
})

test("draws a tile as a closed ring of corners", () => {
  const ring = tileToCoords({x: 8192, y: 8192})

  expect(ring).toHaveLength(5)
  expect(ring[0]).toEqual(ring[4])
  expect(ring[2][0]).toBe(0)
  expect(ring[2][1]).toBeCloseTo(0)
  expect(ring[0][0]).toBeGreaterThan(0)
  expect(ring[0][1]).toBeLessThan(0)
})

test("lists the tiles of the square, bounds included", () => {
  expect(getTilesFromSquare({x1: 1, y1: 5, x2: 2, y2: 6})).toEqual([
    {x: 1, y: 5},
    {x: 1, y: 6},
    {x: 2, y: 5},
    {x: 2, y: 6},
  ])
})

test("splits the tiles into the square, the cluster and the rest", () => {
  const parts = splitTiles({
    square: {x1: 0, y1: 0, x2: 1, y2: 1},
    cluster: [
      {x: 0, y: 0},
      {x: 2, y: 0},
    ],
    restCluster: [{x: 3, y: 0}],
    tiles: [
      {x: 0, y: 0},
      {x: 2, y: 0},
      {x: 9, y: 9},
    ],
  })

  expect(parts.square).toHaveLength(4)
  expect(parts.squareSize).toBe(2)
  expect(parts.cluster).toEqual([
    {x: 2, y: 0},
    {x: 3, y: 0},
  ])
  expect(parts.rest).toEqual([{x: 9, y: 9}])
})

test("accepts a response without restCluster", () => {
  const parts = splitTiles({
    square: {x1: 0, y1: 0, x2: 0, y2: 0},
    cluster: [],
    tiles: [{x: 5, y: 5}],
  })

  expect(parts.rest).toEqual([{x: 5, y: 5}])
})

import {z} from "astro/zod"

const tile = z.object({x: z.number(), y: z.number()})

/**
 * The data of the entry: the tiles of the explorer square, of the cluster around
 * it and the other visited tiles, as `{x, y}` map tiles of the zoom level 14.
 */
export const createStatshuntersSchema = () =>
  z.object({
    square: z.array(tile),
    cluster: z.array(tile),
    rest: z.array(tile),
    squareSize: z.number(),
  })

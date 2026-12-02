import {defineCollection} from "astro:content"
import {
  createStatshuntersSchema,
  statshuntersLoader,
} from "astro-loader-statshunters"

const statshunters = defineCollection({
  loader: statshuntersLoader({apiKey: process.env.STATSHUNTERS_KEY}),
  schema: createStatshuntersSchema(),
})

export const collections = {statshunters}

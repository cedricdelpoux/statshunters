import {fetchStatshunters} from "statshunters"

import {createStatshuntersSchema} from "./schema.js"

const ENTRY_ID = "statshunters"

const createLogger = (logger) => ({
  info: (message) => logger.info(message),
  warn: (message) => logger.warn(message),
  error: (message) => logger.error(message),
})

/**
 * Fetch the explorer tiles of a StatsHunters account on every build and store them as a single
 * entry, `statshunters`.
 *
 * @param {Omit<import("statshunters").Options, "logger">} options The options of `statshunters`
 * @returns {import("astro/loaders").Loader}
 */
export function statshuntersLoader(options) {
  return {
    name: "statshunters-loader",
    schema: createStatshuntersSchema(),
    load: async ({store, parseData, generateDigest, logger}) => {
      const {square, cluster, rest, squareSize} = await fetchStatshunters({
        ...options,
        logger: createLogger(logger),
      })
      const data = {square, cluster, rest, squareSize}
      const digest = generateDigest(data)

      if (store.get(ENTRY_ID)?.digest === digest) return

      store.set({
        id: ENTRY_ID,
        data: await parseData({id: ENTRY_ID, data}),
        digest,
      })
    },
  }
}

import {mkdir, writeFile} from "node:fs/promises"
import {dirname} from "node:path"
import {parseArgs} from "node:util"

import {fetchStatshunters} from "./fetch-statshunters.js"

const USAGE = `Usage: statshunters [options]

Fetch the explorer tiles of a StatsHunters account and print a summary.

Options:
  --api-key <key>  Your StatsHunters API key (or STATSHUNTERS_KEY), found on
                   https://www.statshunters.com/settings
  --out <file>     Write the square, the cluster and the rest as JSON
  --debug          Log the result of the fetch
  --help           Show this help
`

/**
 * @param {string[]} args
 * @param {{env?: Record<string, string | undefined>, logger?: import("./options.js").Logger}} [context]
 */
export async function runCli(args, {env = process.env, logger = console} = {}) {
  const {values} = parseArgs({
    args,
    options: {
      "api-key": {type: "string"},
      out: {type: "string"},
      debug: {type: "boolean"},
      help: {type: "boolean"},
    },
  })

  if (values.help) {
    logger.info(USAGE)
    return
  }

  const tiles = await fetchStatshunters({
    logger,
    apiKey: values["api-key"] ?? env.STATSHUNTERS_KEY,
    debug: values.debug,
  })

  if (values.out) {
    await mkdir(dirname(values.out), {recursive: true})
    await writeFile(values.out, JSON.stringify(tiles))
  }

  logger.info(
    `${tiles.tilesCount} tiles, a square of ${tiles.squareSize} ` +
      `(${tiles.square.length} tiles) and ${tiles.cluster.length} tiles in the cluster`
  )
}

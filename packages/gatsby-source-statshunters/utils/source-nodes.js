const {DEFAULT_OPTIONS} = require("./constants")

const createLogger = ({reporter, debug}) => ({
  info: (message) => debug && reporter.info(`source-statshunters: ${message}`),
  warn: (message) => reporter.warn(`source-statshunters: ${message}`),
  error: (message) => reporter.error(`source-statshunters: ${message}`),
})

exports.sourceNodes = async (
  {actions: {createNode}, createNodeId, createContentDigest, reporter},
  pluginOptions = {}
) => {
  const options = {...DEFAULT_OPTIONS, ...pluginOptions}

  if (!options.api_key) {
    return
  }

  const timer = reporter.activityTimer(
    `source-statshunters: Creating StatsHunters node`
  )

  if (options.debug) {
    timer.start()
  }

  try {
    const {fetchStatshunters, tileToCoords} = await import("statshunters")
    const {square, cluster, rest} = await fetchStatshunters({
      apiKey: options.api_key,
      debug: options.debug,
      logger: createLogger({reporter, debug: options.debug}),
    })
    const nodeData = {
      square: square.map(tileToCoords),
      cluster: cluster.map(tileToCoords),
      tiles: rest.map(tileToCoords),
    }

    createNode({
      id: createNodeId(`StatsHunters`),
      internal: {
        type: "StatsHunters",
        contentDigest: createContentDigest(nodeData),
      },
      ...nodeData,
    })
  } catch (e) {
    reporter.panic(`source-statshunters: ${e.message}`)
  }

  if (options.debug) {
    timer.end()
  }
}

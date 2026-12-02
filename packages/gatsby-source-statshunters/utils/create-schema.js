exports.createSchema = ({actions: {createTypes}}) => {
  createTypes(`
    type StatsHunters implements Node @dontInfer {
      square: [[[Float]]]
      cluster: [[[Float]]]
      tiles: [[[Float]]]
    }
  `)
}

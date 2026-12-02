# gatsby-source-statshunters

## 2.0.0

### Major Changes

- 0187879: Fetch the tiles with `statshunters` and require Node 22.12 or later. The `api_key` and `debug` options, the `StatsHunters` node and its `square`, `cluster` and `tiles` fields do not change. The example moves to `examples/basic` and draws the tiles as an SVG, so it needs no Mapbox key.

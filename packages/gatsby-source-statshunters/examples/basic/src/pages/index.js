import {graphql} from "gatsby"
import React from "react"

const toPath = (tiles) =>
  tiles
    .map(
      ([corner1, corner2, corner3, corner4]) =>
        `M${[corner1, corner2, corner3, corner4]
          .map(([lng, lat]) => `${lng},${-lat}`)
          .join("L")}Z`
    )
    .join("")

const getBounds = (tiles) => {
  let minLng = Infinity
  let minLat = Infinity
  let maxLng = -Infinity
  let maxLat = -Infinity

  for (const ring of tiles) {
    for (const [lng, lat] of ring) {
      minLng = Math.min(minLng, lng)
      maxLng = Math.max(maxLng, lng)
      minLat = Math.min(minLat, -lat)
      maxLat = Math.max(maxLat, -lat)
    }
  }

  return [minLng, minLat, maxLng - minLng, maxLat - minLat]
}

const PageIndex = ({data: {statsHunters}}) => (
  <>
    <h1>StatsHunters</h1>
    <svg
      viewBox={getBounds([
        ...statsHunters.tiles,
        ...statsHunters.cluster,
        ...statsHunters.square,
      ]).join(" ")}
      style={{width: "100%", maxWidth: 760}}
    >
      <path d={toPath(statsHunters.tiles)} fill="#ff0000" />
      <path d={toPath(statsHunters.cluster)} fill="#2ca57e" />
      <path d={toPath(statsHunters.square)} fill="#428cf4" />
    </svg>
    <p>
      {statsHunters.square.length} tiles in the square,{" "}
      {statsHunters.cluster.length} in the cluster and{" "}
      {statsHunters.tiles.length} others.
    </p>
  </>
)

export default PageIndex

export const pageQuery = graphql`
  query IndexQuery {
    statsHunters {
      square
      cluster
      tiles
    }
  }
`

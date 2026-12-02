import {getStatshunters} from "next-statshunters/tiles"

const toPath = (tiles) => tiles.map(({x, y}) => `M${x} ${y}h1v1h-1z`).join("")

export default async function Page() {
  const {square, cluster, rest} = await getStatshunters()
  const tiles = [...square, ...cluster, ...rest]
  const minX = Math.min(...tiles.map(({x}) => x))
  const minY = Math.min(...tiles.map(({y}) => y))
  const maxX = Math.max(...tiles.map(({x}) => x))
  const maxY = Math.max(...tiles.map(({y}) => y))

  return (
    <>
      <h1>StatsHunters</h1>
      <svg
        viewBox={`${minX} ${minY} ${maxX - minX + 1} ${maxY - minY + 1}`}
        style={{width: "100%"}}
      >
        <path d={toPath(rest)} fill="#ff0000" />
        <path d={toPath(cluster)} fill="#2ca57e" />
        <path d={toPath(square)} fill="#428cf4" />
      </svg>
      <p>
        {square.length} tiles in the square, {cluster.length} in the cluster and{" "}
        {rest.length} others.
      </p>
    </>
  )
}

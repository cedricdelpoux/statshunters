import {API_URL} from "./options.js"

/**
 * The tiles of an account, as StatsHunters returns them: `tiles`, the `square`
 * bounds, the `cluster` and the `restCluster`.
 *
 * The URL holds the key, so nothing that could print it reaches an error.
 *
 * @param {string} apiKey
 */
export const fetchTiles = async (apiKey) => {
  let response

  try {
    response = await fetch(`${API_URL}/${encodeURIComponent(apiKey)}/tiles`)
  } catch (e) {
    throw new Error(
      `StatsHunters is unreachable: ${e.cause?.code ?? e.message}`,
      {cause: e}
    )
  }

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "StatsHunters does not know this API key (404), copy it again from https://www.statshunters.com/settings"
        : `StatsHunters answered ${response.status}`
    )
  }

  const data = await response.json()

  if (!Array.isArray(data?.tiles) || !data.square || !data.cluster) {
    throw new Error("StatsHunters returned tiles in an unknown format")
  }

  return data
}

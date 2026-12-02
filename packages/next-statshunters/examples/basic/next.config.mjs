import {existsSync} from "node:fs"
import {resolve} from "node:path"

import {withStatshunters} from "next-statshunters"

if (existsSync(".env")) process.loadEnvFile()

const nextConfig = {
  // The adapter is linked from the monorepo, outside of this folder
  turbopack: {root: resolve(import.meta.dirname, "../../../..")},
}

export default withStatshunters(nextConfig, {
  apiKey: process.env.STATSHUNTERS_KEY,
})

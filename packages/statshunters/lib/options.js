/**
 * @typedef {object} Logger
 * @property {(message: string) => void} info
 * @property {(message: string) => void} warn
 * @property {(message: string) => void} error
 */

/**
 * @typedef {object} FetchOptions
 * @property {string} apiKey The API key of your StatsHunters account, found on https://www.statshunters.com/settings. Read from the `STATSHUNTERS_KEY` environment variable by the CLI.
 * @property {boolean} [debug] Log the result of the fetch
 * @property {Logger} [logger] Receives the messages, `console` by default
 */

export const API_URL = "https://www.statshunters.com/api"

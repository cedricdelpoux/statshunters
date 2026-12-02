<div align="center">
  <h1>statshunters</h1>
  <br/>
  <p>
    <img src="./logo.svg" alt="statshunters" height="100px">
  </p>
  <br/>

[![Npm][badge-npm]][npm]
[![Build Status][badge-build]][actions]
[![Coverage][badge-coverage]][codecov]
[![Downloads][badge-downloads]][npm]
[![PRs welcome][badge-prs]][contributing]
[![MIT license][badge-licence]][licence]
[![Sponsor][badge-sponsor]][sponsor]

</div>

---

`statshunters` fetches your [StatsHunters](https://www.statshunters.com) explorer tiles: the largest square, the cluster around it and the rest of the tiles you visited, as map tiles.

[What are StatsHunters explorer tiles?](https://www.statshunters.com/faq-10-what-are-explorer-tiles)

It powers [gatsby-source-statshunters](https://github.com/cedricdelpoux/statshunters/tree/main/packages/gatsby-source-statshunters), [astro-loader-statshunters](https://github.com/cedricdelpoux/statshunters/tree/main/packages/astro-loader-statshunters) and [next-statshunters](https://github.com/cedricdelpoux/statshunters/tree/main/packages/next-statshunters), and it works without a framework too, for any static site generator or script. Nothing is kept between two runs: every call fetches all the tiles again.

## Features

- The tiles split into the explorer `square`, the `cluster` around it and the `rest`, a tile belonging to one part only
- Every tile as `{x, y}`, a [slippy map](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames) tile of the zoom level 14, like [strava-tiles](https://github.com/cedricdelpoux/strava-sync/tree/main/packages/strava-tiles)
- `tileToCoords()` to turn a tile into the `[lng, lat]` corners of its polygon
- A command line to print a summary or write the tiles as JSON

## Installation

It requires Node.js 22.12 or later. Download the package from the npm registry:

```shell
npm install statshunters
```

## API key

Log in to [StatsHunters](https://www.statshunters.com) and copy the API key from the [settings page](https://www.statshunters.com/settings). Keep it in the environment or in a `.env` file, and out of your repository:

```dotenv
STATSHUNTERS_KEY=your-api-key
```

## Command line

```shell
npx statshunters                            # prints a summary
npx statshunters --out public/tiles.json    # writes the tiles as JSON
```

It reads `STATSHUNTERS_KEY` from the environment or from a `.env` file. Run it with `--help` to list its options.

## Usage

```js
import {fetchStatshunters, tileToCoords} from "statshunters"

const {square, cluster, rest, squareSize, tilesCount} = await fetchStatshunters(
  {apiKey: process.env.STATSHUNTERS_KEY}
)

square.map(tileToCoords) // [[[lng, lat], ...], ...]
```

## Options

| Option   | Description                                                        |
| -------- | ------------------------------------------------------------------ |
| `apiKey` | Required. The API key of your StatsHunters account                 |
| `debug`  | Log the result of the fetch, `false` by default                    |
| `logger` | `{info, warn, error}` receiving the messages, `console` by default |

## Result

| Field        | Description                                   |
| ------------ | --------------------------------------------- |
| `square`     | The tiles of the largest fully covered square |
| `cluster`    | The tiles of the cluster around the square    |
| `rest`       | The other visited tiles                       |
| `squareSize` | The side of the square, in tiles              |
| `tilesCount` | The number of visited tiles                   |

## Support this project

<p align="center">
  <a href="https://github.com/cedricdelpoux"><img src="https://images.weserv.nl/?url=github.com/cedricdelpoux.png&w=128&h=128&fit=cover&mask=circle" width="64" height="64" alt="Cédric Delpoux"></a>
</p>

<p align="center">
  Hi, I'm <a href="https://cedricdelpoux.fr/en">Cédric</a>.<br>
  Between my three kids, I maintain <a href="https://github.com/cedricdelpoux?tab=repositories">open source projects</a> during my free time.<br>
  If my work is useful to you, a star, a one-time tip or a monthly sponsorship all help a lot.<br>
  Thank you very much!
</p>

<p align="center">
  <a href="https://thanks.dev/u/gh/cedricdelpoux"><img src="https://img.shields.io/badge/thanks.dev-000000?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyMCI%2BPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIuNiIgZD0iTTkgMkM2IDIgNS41IDMgNS41IDUuNVY4QzUuNSA5LjMgNC41IDEwIDIgMTBDNC41IDEwIDUuNSAxMC43IDUuNSAxMlYxNC41QzUuNSAxNyA2IDE4IDkgMThNMTUgMkMxOCAyIDE4LjUgMyAxOC41IDUuNVY4QzE4LjUgOS4zIDE5LjUgMTAgMjIgMTBDMTkuNSAxMCAxOC41IDEwLjcgMTguNSAxMlYxNC41QzE4LjUgMTcgMTggMTggMTUgMTgiLz48L3N2Zz4%3D" alt="thanks.dev"></a>
  <a href="https://github.com/sponsors/cedricdelpoux"><img src="https://img.shields.io/badge/GitHub%20Sponsors-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="GitHub Sponsors"></a>
  <a href="https://ko-fi.com/cedricdelpoux"><img src="https://img.shields.io/badge/Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Ko-fi"></a>
  <a href="https://paypal.me/cedricdelpoux"><img src="https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white" alt="PayPal"></a>
</p>

[badge-npm]: https://img.shields.io/npm/v/statshunters.svg?style=flat-square
[badge-downloads]: https://img.shields.io/npm/dt/statshunters.svg?style=flat-square
[badge-build]: https://img.shields.io/github/actions/workflow/status/cedricdelpoux/statshunters/ci.yml?branch=main&style=flat-square
[badge-coverage]: https://img.shields.io/codecov/c/github/cedricdelpoux/statshunters/main.svg?flag=statshunters&style=flat-square
[badge-prs]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[badge-licence]: https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square
[badge-sponsor]: https://img.shields.io/badge/sponsor-%E2%99%A5-ea4aaa.svg?style=flat-square
[npm]: https://www.npmjs.com/package/statshunters
[actions]: https://github.com/cedricdelpoux/statshunters/actions/workflows/ci.yml
[codecov]: https://app.codecov.io/gh/cedricdelpoux/statshunters/tree/main/packages/statshunters
[contributing]: https://github.com/cedricdelpoux/statshunters/blob/main/CONTRIBUTING.md
[licence]: https://github.com/cedricdelpoux/statshunters/blob/main/LICENCE.md
[sponsor]: #support-this-project

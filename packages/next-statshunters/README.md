<div align="center">
  <h1>next-statshunters</h1>
  <br/>
  <p>
    <img src="./logo.svg" alt="next-statshunters" height="100px">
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

Next.js integration to use StatsHunters as a data source

The fetching is done by [statshunters](https://github.com/cedricdelpoux/statshunters/tree/main/packages/statshunters), which works without Next.js too. `withStatshunters()` fetches the tiles once when `next dev` or `next build` starts, and `next-statshunters/tiles` reads them.

## Installation

It requires Node.js 22.12 or later. Download the package from the npm registry:

```shell
npm install next-statshunters
```

The integration needs your StatsHunters API key, see [API key](https://github.com/cedricdelpoux/statshunters/tree/main/packages/statshunters#api-key).

## Usage

```js
// next.config.mjs
import {withStatshunters} from "next-statshunters"

export default withStatshunters({}, {apiKey: process.env.STATSHUNTERS_KEY})
```

```jsx
// app/page.jsx
import {getStatshunters} from "next-statshunters/tiles"

export default async function Page() {
  const {square, cluster, rest} = await getStatshunters()

  return <p>{square.length} tiles in the square</p>
}
```

`withStatshunters(nextConfig, options)` takes the [options](https://github.com/cedricdelpoux/statshunters/tree/main/packages/statshunters#options) of statshunters, except `logger`, and `dataFile`, the JSON file the tiles are written to (`.statshunters/tiles.json` by default, add it to your `.gitignore`). Every `next dev` and `next build` fetches the tiles again and rewrites that file, so it is never reused. `getStatshunters()` returns the [result](https://github.com/cedricdelpoux/statshunters/tree/main/packages/statshunters#result).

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

[badge-npm]: https://img.shields.io/npm/v/next-statshunters.svg?style=flat-square
[badge-downloads]: https://img.shields.io/npm/dt/next-statshunters.svg?style=flat-square
[badge-build]: https://img.shields.io/github/actions/workflow/status/cedricdelpoux/statshunters/ci.yml?branch=main&style=flat-square
[badge-coverage]: https://img.shields.io/codecov/c/github/cedricdelpoux/statshunters/main.svg?flag=next-statshunters&style=flat-square
[badge-prs]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[badge-licence]: https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square
[badge-sponsor]: https://img.shields.io/badge/sponsor-%E2%99%A5-ea4aaa.svg?style=flat-square
[npm]: https://www.npmjs.com/package/next-statshunters
[actions]: https://github.com/cedricdelpoux/statshunters/actions/workflows/ci.yml
[codecov]: https://app.codecov.io/gh/cedricdelpoux/statshunters/tree/main/packages/next-statshunters
[contributing]: https://github.com/cedricdelpoux/statshunters/blob/main/CONTRIBUTING.md
[licence]: https://github.com/cedricdelpoux/statshunters/blob/main/LICENCE.md
[sponsor]: #support-this-project

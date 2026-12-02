# statshunters monorepo

npm workspaces monorepo. The core packages (`statshunters`, `astro-loader-statshunters`, `next-statshunters`) are ESM checked with tsc (JSDoc types), the Gatsby package is CommonJS JavaScript. Node >= 22.12.

## Layout

- `packages/statshunters`: the core, ESM with JSDoc types built into the git-ignored `types/`, tested with vitest. It owns everything that touches the StatsHunters API (`https://www.statshunters.com/api/<key>/tiles`): `fetchStatshunters()` fetches all the explorer tiles again on every call and returns plain data (`square`, `cluster`, `rest`, `squareSize`, `tilesCount`, tiles as `{x, y}` at zoom 14). Frameworks inject a logger (`{info, warn, error}`). Its CLI bin is `statshunters` (`--out` writes the JSON).
- `packages/gatsby-source-statshunters`: the Gatsby plugin, a thin adapter over `statshunters` (options, node, schema), loaded with `import()` in `utils/source-nodes.js`. It is the former `gatsby-source-statshunters` repository: its `api_key` and `debug` options, its `StatsHunters` node and its `square`, `cluster` and `tiles` fields (lists of polygon rings) did not change. Its `examples/basic` is a Gatsby site with its own tooling, it is not a workspace.
- `packages/astro-loader-statshunters`: the Astro content loader over `statshunters`, one `statshunters` entry fetched again by every `load()`. Its `examples/basic` site installs the loader as a copy (`install-links=true`), because Astro fails on a symlinked one.
- `packages/next-statshunters`: the Next.js adapter. `withStatshunters()` fetches once when `next dev` or `next build` starts and writes the result to `.statshunters/tiles.json` (`dataFile`), because the server code is bundled apart and `next start` runs without the config phase. `next-statshunters/tiles` reads that file. It is rewritten by every run, never reused instead of a fetch.
- The examples are not workspaces, their lockfiles are git-ignored, and they read `STATSHUNTERS_KEY` from their own git-ignored `.env`. They draw the tiles as an SVG, so they need no map key.
- Shared at the root: `eslint.config.js` (one flat config with per-package overrides), `.prettierrc`, `.prettierignore`, `.editorconfig`, `.npmrc`, `.github/`, `.changeset/`, and the single `package-lock.json`.
- The dev dependencies shared by the packages (eslint, prettier, typescript, vitest, coverage, `@types/node`, globals) live in the root `package.json`. A package declares only its own.
- Each package keeps its own `LICENCE.md` copy because npm packs it from the package folder.
- The repository is `cedricdelpoux/statshunters` on GitHub (formerly `gatsby-source-statshunters`), the `repository.url` of every package points to it.
- Internal dependency ranges (`statshunters: ^1.0.0`) stay as they are: npm links the workspace packages while the versions satisfy the ranges.

## Data

Nothing is cached between runs: the API has no way to ask only for the new tiles, so every run fetches everything. The API answers `{tiles, square: {x1, y1, x2, y2}, cluster, restCluster}`. The core splits it like [strava-tiles](https://github.com/cedricdelpoux/strava-sync/tree/main/packages/strava-tiles) does: `square` (every tile of the largest fully covered square), `cluster` (cluster and `restCluster` minus the square) and `rest` (the other tiles). The Gatsby node keeps its old names, `rest` being its `tiles`.

The API key is in the URL: the core never puts it in a message or an error.

## Logos

Each package has a `logo.svg` (the README header) and a table icon in `.github/assets/icons/<package>.svg` (the root README table). The root `logo.svg` is the `statshunters` one. The family copies the youtube-videos-sync geometry and only swaps the base mark.

- The base mark is the neutral tile of google-docs-sync: a 224 px square (`rx` 56) filled with `#9AA0A6` at 25% opacity. The official StatsHunters crosshair (black `#000`, taken from the site's 512 px icon) sits inside it at `translate(112 112) scale(.62)`: a ring of radius 92.5 and stroke 22, a dot of radius 45 and four ticks 22 wide reaching 124.5 from the centre, so 154 px across and centred on the tile. The orange `#FC4C02` of the wordmark is not used, the wordmark is not part of the symbol.
- Badges are discs of radius 51 centred on the tile corners, (224, 224) and (0, 224), each with a transparent gap of radius 65 cut into the tile. Bottom-right is the feature, bottom-left the framework, only on framework packages. Every logo uses `viewBox="-53 -2 330 279"`.
- Features: `statshunters` is sync `#0969DA`. `gatsby-source-statshunters`, `astro-loader-statshunters` and `next-statshunters` get their framework (Gatsby `#639`, Astro and Next on the neutral grey `#3D444D` at 90%) bottom-left and sync bottom-right.
- Table icons use `viewBox="0 0 102 102"` for one disc and `0 0 194 102` for two (framework disc at `translate(0 0)`, feature disc at `translate(92 0)`, a gap of radius 59 centred on `cx` 143 cut out of the framework disc), shown 20 px tall in the HTML table of the root README.
- `.claude/previews/logos.html` shows every logo at 32 and 100 px and every icon at 24 px on white and on `#0d1117`.

## Examples

The example sites are not workspaces: each one installs on its own with `npm install` in its folder (its `package-lock.json` is git-ignored).

- The Gatsby one loads the plugin by path in `gatsby-config.js` (`require.resolve("../..")`) and sets `NODE_OPTIONS=--no-deprecation` in its scripts (the `punycode` deprecation of `uri-js` and `node-fetch` 2, pulled by Gatsby, would show up as `ERROR UNKNOWN` on every build). It declares `react` and `react-dom` ^18 directly (Gatsby 5), `dotenv`, and `allowScripts`.
- Each one pins its dev server to its own port: `gatsby-source-statshunters/examples/basic` 8122, `astro-loader-statshunters/examples/basic` 8123 and `next-statshunters/examples/basic` 8124. Astro (`strictPort`) and Next.js fail when the port is busy, Gatsby offers another one.
- The Astro example installs the loader as a copy (`install-links=true`), so its `package.json` overrides `statshunters` with `file:../../../statshunters`: the copy of the loader would otherwise fetch the core from npm, where a version not published yet is missing. The override stays valid after the publication.
- Their `.env` holds `STATSHUNTERS_KEY`, found on https://www.statshunters.com/settings. The Next one also ignores `.statshunters/`.

## Commands

Run from the root.

- `npm install`: install everything and link the packages. With npm 10, a fresh resolution without a lock fails on the gatsby peer dependencies (npm bug): use npm 11 (`npx npm@11 install`) when the lock needs to be regenerated.
- `npm run lint`: builds the types first, then runs `eslint` in each package (and `tsc --noEmit` in the ES module ones), then `prettier --check .` at the root.
- `npm test`: runs each package test script (vitest). Each one writes `coverage/lcov.info`, git-ignored and not packed. The tests only write in temporary folders.
- `npm run build`: `tsc` in the ES module packages, it writes the git-ignored `types/` folder.
- `npm run format`: `prettier --write .`.
- `npm pack --dry-run -w <package>`: check the published files.

## Commits and releases

Commits, versioning and publishing follow the `open-source` skill: the package name as scope, one release commit per bumped package, versioned locally and pushed to `main`.

- Independent versions with changesets (`.changeset/config.json`, base branch `main`). A change to a package comes with a changeset: `npm run changeset`.
- `.github/workflows/release.yml` only publishes: it runs `npm run release` (`changeset publish`) with the `NPM_TOKEN` secret and `NPM_CONFIG_PROVENANCE=true`, for the versions npm does not have yet. The packages show the user as publisher and keep the provenance badge. There is no trusted publisher on purpose. A guard step fails the run when a changeset is pending, so the action never versions, commits or opens a pull request.
- `NPM_TOKEN` is a granular npm access token (read and write on all packages, bypass two-factor authentication), which expires after 90 days at most: when a release fails with an authentication error, create a new one and run `gh secret set NPM_TOKEN -R cedricdelpoux/statshunters`. A token can create a new package, so new packages are published by the workflow like the others. `statshunters`, `astro-loader-statshunters` and `next-statshunters` start at `1.0.0` in their `package.json`, with no changeset: the first push publishes them, along with the major changeset of `gatsby-source-statshunters` (2.0.0). `changeset publish` publishes `statshunters` before the packages that depend on it.
- Tags are `<package>@<version>`. The Gatsby plugin was imported with its history, its old tags are renamed `gatsby-source-statshunters@<version>` (the repository had none before the merge).
- `.github/workflows/ci.yml` runs lint and tests on Node 22 and 24 (Gatsby 5 does not support Node 26). The Node 24 job uploads the `coverage/lcov.info` of each package to Codecov, one flag per package (`codecov.yml`, informational statuses, `carryforward`), with the `CODECOV_TOKEN` secret and `fail_ci_if_error: false`.

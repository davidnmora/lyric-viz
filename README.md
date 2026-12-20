# Visualizing Top 10 Billboard Hits from 1958-2022

React App for visualizing, scrolly-telling, interacting with the lyric data.

A 2023 prototype, not maintained: one point per lyric line of every Top 10 hit through 2022.

## Related repos

| Repo | Relation |
|---|---|
| [billboard-lyric-exploration](https://github.com/davidnmora/billboard-lyric-exploration) | **Upstream.** The lyric lines, embeddings and labels it shows (deepscatter tiles from `convert-data-to-deepscatter-format.sh`). |
| [pop-lyrics](https://github.com/davidnmora/pop-lyrics) | **Upstream, planned.** The current lyrics corpus (Top 20, through 2026), joined on `song_id`, if this is revived. |

Powered by the oh-so-powerful [deepscatter.js library](https://github.com/nomic-ai/deepscatter) in combination with DudckDB for fast text search.

### To spin up locally, run `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Deploy to Github pages: `yarn deploy`

### DuckDB

Uses https://github.com/duckdb/duckdb-wasm/tree/master/packages/duckdb-wasm-app as a starting point for the app

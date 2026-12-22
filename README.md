# Visualizing Top 10 Billboard Hits from 1958-2022

React App for visualizing, scrolly-telling, interacting with the lyric data.

A 2023 prototype, not maintained: one point per lyric line of every Top 10 hit through 2022.

## Related repos

| Repo | Role |
|---|---|
| [foundational-billboard-hits-data](https://github.com/davidnmora/foundational-billboard-hits-data) (private) | Builds every dataset: weekly chart, lyrics, love-song labels, artists (images planned). Writes each consumer's input files. |
| [pop-music-collaboration-network](https://github.com/davidnmora/pop-music-collaboration-network) | Consumer. Collaboration graph and site; reads its committed `data/input/`. |
| [pop-love-songs](https://github.com/the-pudding/pop-love-songs) | Consumer. The live Pudding piece, "Is the Love Song Dying?"; its data file comes from `make piece`. |
| [hot100](https://github.com/davidnmora/hot100) | Archived. Old home of the weekly chart; now `charts/` in the data repo. Kept for the Pudding piece's links. |
| [pop-lyrics](https://github.com/davidnmora/pop-lyrics) | Archived (private). Old home of the lyrics; now `lyrics/`. |
| [love-song-labels](https://github.com/davidnmora/love-song-labels) | Archived (private). Old home of the labels; now `labels/`. |
| [billboard-lyric-exploration](https://github.com/davidnmora/billboard-lyric-exploration) | Archived (private). Source of this app's lyric lines, embeddings and labels. |

Powered by the oh-so-powerful [deepscatter.js library](https://github.com/nomic-ai/deepscatter) in combination with DudckDB for fast text search.

### To spin up locally, run `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Deploy to Github pages: `yarn deploy`

### DuckDB

Uses https://github.com/duckdb/duckdb-wasm/tree/master/packages/duckdb-wasm-app as a starting point for the app

# Visualizing Top 10 Billboard Hits from 1958-2022

**Replaced by [Pop Music Lyric Map](https://github.com/davidnmora/pop-music-lyric-map) ([live site](https://davidnmora.github.io/pop-music-lyric-map/)).** This 2023 prototype is archived; its [old site](https://davidnmora.github.io/lyric-viz/) still opens.

A scrollytelling scatter plot of lyrics. Each point is one lyric line of a Billboard Top 10 hit, positioned by sentence embedding. A 2023 prototype, not maintained.

The data is a frozen 2023 snapshot of prebuilt [deepscatter](https://github.com/nomic-ai/deepscatter) tiles in `deepscatter-tiles/*.feather`, exported from the archived `billboard-lyric-exploration` repo. Nothing regenerates them, and the app does not read from `foundational-billboard-hits-data`.

Tile columns the app uses: `x`, `y`, `lyric_line`, `song`, `performer`, `generic_genre`, `chart_debut`, `chart_debut_date_normalized_0_to_1`, `genre_position_band`, `near_neighbors_count`, `gender`, `gpt3_song_is_love_or_sex_or_no`.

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

## Development

React + TypeScript + webpack. deepscatter is vendored, not installed: `src/src-from-lyric-viz/components/deepscatter/deepscatter-dist-for-ease-of-access-and-edit.js`. DuckDB-WASM provides the text search.

- `yarn start`: dev server on http://localhost:9005
- `yarn build:release`: production build into `build/`
- `yarn build:debug`: development build into `build/debug/`
- `yarn deploy`: publish `build/` to GitHub Pages (run `yarn build:release` first)

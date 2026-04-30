# Leaderboard data

Each `leaderboard_<shuttle>.csv` is loaded by `src/components/Leaderboard.jsx`
when the user picks the matching pill in the shuttle selector.

## CSV schema

The header row must contain exactly these columns (extra columns are ignored,
missing columns render as `—`):

| column         | type    | example  | notes                                |
| -------------- | ------- | -------- | ------------------------------------ |
| `model`        | string  | `Qwen3-Coder` | shown in column 1 |
| `organization` | string  | `Alibaba`     | grouping/filter facet |
| `params`       | string  | `480B`        | free-form, e.g. `7B`, `685B`, `1T` |
| `context`      | string  | `262K`        | free-form context window |
| `stx`          | number  | `86.8`        | syntax pass rate, % |
| `eqv`          | number  | `23.4`        | formal equivalence pass rate, % (headline metric) |
| `cov_mean`     | number  | `66.8`        | mean partition coverage, % |
| `open_weights` | bool    | `true`        | reserved for future filters |

Sort by **EQV descending** is the default — the leaderboard auto-sorts on load.

## Files in this folder

- `leaderboard_all.csv` — aggregate over all shuttles. Currently populated with the
  numbers from Table 2 of the paper.
- `leaderboard_<shuttle>.csv` for each Tiny Tapeout shuttle (`TT06`, `TT07`, `TT08`,
  `TT09`, `TT10_IHP-02`, `TT10_IHP-25a`, `TTsky25a`). **These are placeholders**
  initially seeded with the aggregate; replace each with its real per-shuttle
  numbers when available. Until you do, the leaderboard shows an inline notice
  warning the visitor.

## Adding/removing a shuttle

1. Drop a new `leaderboard_<id>.csv` into this folder.
2. Add a matching `{ id, label }` to the `SHUTTLES` array in `src/constants.js`.
3. That's it — the slider and fetch URL update automatically.

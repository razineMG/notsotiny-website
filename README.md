# NotSoTiny — Project Website

Source code for the public landing page and leaderboard of
**NotSoTiny: A Large, Living Benchmark for RTL Code Generation**, accepted at
the 63rd ACM/IEEE Design Automation Conference (DAC '26).

This repository contains a small static website that:

- showcases the paper (title, authors, abstract-style intro, BibTeX),
- links out to the paper, the GitHub code repo, and the HuggingFace dataset,
- explains the benchmark construction pipeline and compares NotSoTiny to prior
  RTL benchmarks (Table 1 of the paper), and
- hosts a sortable, searchable, per-shuttle **leaderboard** of LLMs evaluated on
  NotSoTiny (Table 2 of the paper).

It is built as a single-page React application, compiled to plain HTML/CSS/JS,
and is designed to be hosted for free on **GitHub Pages**. No backend, no
database — leaderboard data lives in CSV files in this repo.

---

## Table of contents

1. [Quick links for the impatient](#quick-links-for-the-impatient)
2. [What lives where (file map)](#what-lives-where-file-map)
3. [Tech stack and why](#tech-stack-and-why)
4. [Local setup (one-time)](#local-setup-one-time)
5. [Day-to-day: running the site locally](#day-to-day-running-the-site-locally)
6. [Editing content — common recipes](#editing-content--common-recipes)
   - [Update the paper / code / dataset URLs](#a-update-the-paper--code--dataset-urls)
   - [Edit the title, tagline, or hero badge](#b-edit-the-title-tagline-or-hero-badge)
   - [Add or edit a News entry](#c-add-or-edit-a-news-entry)
   - [Update leaderboard numbers](#d-update-leaderboard-numbers)
   - [Add a new model row](#e-add-a-new-model-row)
   - [Add a new Tiny Tapeout shuttle](#f-add-a-new-tiny-tapeout-shuttle)
   - [Remove an old shuttle](#g-remove-an-old-shuttle)
   - [Show/hide a leaderboard column](#h-showhide-a-leaderboard-column)
   - [Change the default sort](#i-change-the-default-sort)
   - [Replace the pipeline figure](#j-replace-the-pipeline-figure)
   - [Edit the comparison table (Table 1)](#k-edit-the-comparison-table-table-1)
   - [Update the BibTeX](#l-update-the-bibtex)
   - [Update authors / affiliations](#m-update-authors--affiliations)
   - [Tweak colors / theme](#n-tweak-colors--theme)
7. [Deploying to GitHub Pages](#deploying-to-github-pages)
8. [Custom domain](#custom-domain)
9. [Maintenance playbook](#maintenance-playbook)
10. [Troubleshooting](#troubleshooting)
11. [License and credits](#license-and-credits)

---

## Quick links for the impatient

| You want to… | Open this file |
|---|---|
| change a URL, name, BibTeX, news entry, or which columns/shuttles appear | `src/constants.js` |
| change leaderboard numbers | `public/data/leaderboard_<shuttle>.csv` |
| change the pipeline figure | `public/images/pipeline.svg` |
| change the comparison-table numbers (vs VeriGen, RTLLM, etc.) | `src/components/ComparisonTable.jsx` |
| change colors | `src/index.css` (top: CSS variables) and `src/App.css` |
| restructure the page layout | `src/App.jsx` |

If you're only ever going to touch this project to update the leaderboard, you
will live in `public/data/`.

---

## What lives where (file map)

```text
notsotiny.github.io/
├── README.md                     ← this file
├── package.json                  ← npm scripts & dependencies
├── package-lock.json             ← exact versions, do not edit by hand
├── vite.config.js                ← build config; sets `base: './'` (works at any URL)
├── index.html                    ← root HTML; <meta> tags, page <title>, favicon link
├── .gitignore                    ← node_modules, dist, etc.
│
├── public/                       ← anything in here is copied verbatim into the build
│   ├── favicon.svg
│   ├── images/
│   │   └── pipeline.svg          ← Figure 1 placeholder; replace with the camera-ready SVG/PNG
│   └── data/
│       ├── README.md             ← CSV schema documentation
│       ├── leaderboard_all.csv         ← aggregate (Table 2 of paper)
│       ├── leaderboard_TT06.csv        ← per-shuttle leaderboards (placeholders for now)
│       ├── leaderboard_TT07.csv
│       ├── leaderboard_TT08.csv
│       ├── leaderboard_TT09.csv
│       ├── leaderboard_TT10_IHP-02.csv
│       ├── leaderboard_TT10_IHP-25a.csv
│       └── leaderboard_TTsky25a.csv
│
└── src/                          ← React source code
    ├── main.jsx                  ← React entry point; mounts <App/>
    ├── App.jsx                   ← page composition: Hero → Intro → News → … → Footer
    ├── App.css                   ← page-specific styles (hero gradient, table styling, etc.)
    ├── index.css                 ← global styles + CSS variables (colors)
    ├── constants.js              ← ALL editable copy: links, authors, news, BibTeX, columns, shuttles
    └── components/
        ├── Hero.jsx              ← top banner: name, tagline, big buttons (Paper / Code / Dataset / Cite)
        ├── Intro.jsx             ← 4 feature cards
        ├── News.jsx              ← chronological news/changelog list
        ├── Pipeline.jsx          ← <img> wrapper around public/images/pipeline.svg
        ├── ComparisonTable.jsx   ← Table 1 of the paper (hard-coded numbers)
        ├── Leaderboard.jsx       ← loads CSV, sortable + searchable table
        ├── ShuttleSelector.jsx   ← pill group: All Shuttles | TT06 | … | TTsky25a
        ├── BibTeX.jsx            ← dark code block with copy-to-clipboard
        └── Footer.jsx            ← author block, affiliations, license note
```

After running `npm install` you'll also see a `node_modules/` folder (the
downloaded dependencies, ~150 MB) and after `npm run build` a `dist/` folder
(the compiled site, ~1 MB). Both are gitignored.

---

## Tech stack and why

| Layer | Choice | Why |
|---|---|---|
| Build tool | **Vite 5** | ~10× faster than Create React App, zero config for the simple case, produces a small static `dist/`. |
| UI framework | **React 18** | Industry standard; the LiveBench reference site uses it; lots of help available online. |
| CSS framework | **Bulma 1** | CSS-only (no JS dependency), classless-friendly, very small footprint. Also what LiveBench uses, so the look-and-feel is portable. |
| Tables / icons | **Papaparse** + **Font Awesome 6** | Papaparse parses CSV in the browser; Font Awesome gives the medal/database/GitHub icons in the buttons. |
| Deploy | **gh-pages npm package** | One command (`npm run deploy`) to push the built site to the `gh-pages` branch. |

There is intentionally **no router, no state library, no testing framework, no
TypeScript, and no backend**. It's a single page; complexity stays low.

---

## Local setup (one-time)

You only need to do this once per machine.

### Prerequisites

- A working **Linux / WSL2 / macOS** terminal (Windows works too, but the
  commands below are for bash/zsh).
- About 200 MB of free disk space.

### Step 1 — Install Node.js + npm via nvm (recommended)

`nvm` (Node Version Manager) lets you install multiple Node versions in your
home directory without `sudo` and keeps them isolated from your system.

```bash
curl -fsSL -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# Load nvm in the current shell (it's also auto-loaded in new shells via ~/.bashrc)
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"

# Install the latest LTS Node (gives you `node` and `npm`)
nvm install --lts

# Verify
node --version    # should print v20.x.x or v22.x.x or similar
npm --version     # should print 10.x or 11.x
```

If you get `command not found: nvm` after opening a new terminal, your shell
isn't sourcing `~/.bashrc`. Run the two `export` + `.` lines above. (This is
common inside Cursor's integrated terminals — a one-time annoyance.)

### Step 2 — Install the project dependencies

From the repo root:

```bash
cd notsotiny.github.io
npm install
```

This downloads ~112 packages into `node_modules/` and produces
`package-lock.json`. Takes ~10 seconds on a decent connection.

You're done with one-time setup.

---

## Day-to-day: running the site locally

```bash
cd ~/projects/hello-lab/notsotiny-website/notsotiny.github.io
npm run dev
```

You'll see:

```text
VITE v5.4.21  ready in 158 ms
➜  Local:   http://localhost:5173/
```

Open <http://localhost:5173/> in your browser. **Edits to any source file are
hot-reloaded** — save the file, the browser updates automatically (no refresh
needed for component changes; CSS is even faster).

To stop the dev server: `Ctrl+C` in the terminal.

To preview the **production build** (what visitors will actually see):

```bash
npm run build      # produces dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

`npm run preview` is what you should use right before deploying to make sure
the build is healthy.

---

## Editing content — common recipes

> ⚠️ **Almost every textual edit you'll want to make lives in
> `src/constants.js`.** Open that file first.

### a. Update the paper / code / dataset URLs

**File:** `src/constants.js`

Find the `LINKS` block at the top and replace the `TODO` URLs:

```js
export const LINKS = {
  paperArxiv:  'https://arxiv.org/abs/2511.XXXXX',          // ← put real arXiv ID
  github:      'https://github.com/<your-org>/notsotiny',   // ← code repo
  hfDataset:   'https://huggingface.co/datasets/<org>/notsotiny',
  submitIssue: 'https://github.com/<your-org>/notsotiny/issues',
  tinyTapeout: 'https://tinytapeout.com',
};
```

The Hero buttons and Footer pick up these URLs automatically.

### b. Edit the title, tagline, or hero badge

The big "NotSoTiny" name and "A large, living benchmark…" tagline live in
`src/components/Hero.jsx`:

```jsx
<span className="badge">Accepted at DAC 2026</span>
<h1 className="name">NotSoTiny</h1>
<p className="tagline">
  A large, living benchmark for RTL code generation — built from real
  Tiny Tapeout designs and graded with formal equivalence checking.
</p>
```

Edit those three lines directly. To change which buttons appear, add or remove
`<a>` / `<button>` elements in the `.button-row` below.

### c. Add or edit a News entry

**File:** `src/constants.js`

```js
export const NEWS = [
  {
    date:  '2026-01',
    title: 'Shuttle TT11 added to the benchmark',
    body:  'Eighth shuttle ingested; benchmark now contains 1,247 deduplicated tasks.',
  },
  // ...older entries below
];
```

Newest entry goes **first** (the page renders them in array order).

### d. Update leaderboard numbers

**File:** `public/data/leaderboard_all.csv` (or `leaderboard_<shuttle>.csv`)

The CSV header must be exactly:

```csv
model,organization,params,context,stx,eqv,cov_mean,open_weights
```

Edit numbers in any spreadsheet program (LibreOffice, Excel, Google Sheets) or
a text editor. **Save as CSV with comma separator and UTF-8 encoding.**

To re-test after editing:

1. Save the CSV.
2. The dev server picks up the change automatically — refresh your browser.
3. Verify the row appears and is sorted correctly (by EQV descending by
   default).

A note on the schema is in `public/data/README.md`.

### e. Add a new model row

Open the relevant CSV and append a row matching the header order:

```csv
Claude-4-Opus,Anthropic,?B,200K,89.2,28.4,72.5,false
```

Use `?` for unknown values (e.g., undisclosed parameter counts) — they'll
render as plain text. Numeric columns must be plain numbers (no `%` sign — the
component appends it).

### f. Add a new Tiny Tapeout shuttle

When a new Tiny Tapeout shuttle (say `TT11`) lands and you ingest it:

1. **Create the CSV:**
   ```bash
   cp public/data/leaderboard_all.csv public/data/leaderboard_TT11.csv
   # then edit TT11.csv with the per-shuttle results
   ```
2. **Register it** in `src/constants.js`:
   ```js
   export const SHUTTLES = [
     { id: 'all',          label: 'All Shuttles', isAggregate: true },
     { id: 'TT06',         label: 'TT06' },
     // ...
     { id: 'TTsky25a',     label: 'TTsky25a' },
     { id: 'TT11',         label: 'TT11' },     // ← new
   ];
   ```
3. **Update the aggregate** `leaderboard_all.csv` so the "All Shuttles"
   numbers reflect the new data.

That's it — the new pill appears in the slider on the next browser refresh.

### g. Remove an old shuttle

Drop its entry from the `SHUTTLES` array and (optionally) delete the CSV file
from `public/data/`. The site stops fetching that file immediately.

### h. Show/hide a leaderboard column

**File:** `src/constants.js`

```js
export const COLUMNS = [
  { accessor: 'model',        label: 'Model',        numeric: false },
  { accessor: 'organization', label: 'Organization', numeric: false },
  { accessor: 'params',       label: 'Params',       numeric: false },
  { accessor: 'context',      label: 'Context',      numeric: false },
  { accessor: 'stx',          label: 'STX (%)',      numeric: true, format: 'percent1' },
  { accessor: 'eqv',          label: 'EQV (%)',      numeric: true, format: 'percent1', highlight: true },
  { accessor: 'cov_mean',     label: 'Cov μ (%)',    numeric: true, format: 'percent1' },
];
```

- **To hide a column:** delete (or comment out) its row.
- **To add a new column:** add a row whose `accessor` matches a header in
  every CSV. Set `numeric: true` for right-aligned/sortable-as-number columns.
  Set `format: 'percent1'` to render as `12.3%`.
- **To rename a column header:** change the `label`.

### i. Change the default sort

```js
export const DEFAULT_SORT = { accessor: 'eqv', order: 'desc' };
```

Set `accessor` to any column that exists in `COLUMNS`. Use `'asc'` or `'desc'`.

### j. Replace the pipeline figure

Drop your image into `public/images/`. Two options:

**Same name, same format:** overwrite `public/images/pipeline.svg` — no code
changes needed.

**Different name or format:** put the file in `public/images/` (PNG / JPG / SVG
all fine), then update `src/components/Pipeline.jsx`:

```jsx
<img src={`${baseUrl}images/pipeline-final.png`} alt="..." />
```

You can also edit the `<figcaption>` text in the same file.

### k. Edit the comparison table (Table 1)

**File:** `src/components/ComparisonTable.jsx`

Numbers are baked in as a plain JavaScript array at the top of the file:

```js
const ROWS = [
  { name: 'VeriGen',     samples: 17,   locs: 17.05,  complexity: 2.12,  living: false, ref: 'https://...' },
  // ...
  { name: 'NotSoTiny',   samples: 1112, locs: 118.07, complexity: 21.90, living: true,  highlight: true },
];
```

Add, remove, or edit rows directly. The `highlight: true` flag puts the row
on a yellow background to draw the eye to NotSoTiny. The `ref` URL turns the
benchmark name into a link.

### l. Update the BibTeX

**File:** `src/constants.js`

```js
export const BIBTEX = `@inproceedings{ghorab2026notsotiny,
  title     = {NotSoTiny: ...},
  author    = {Ghorab, Razine Moundir and ...},
  booktitle = {Proceedings of the 63rd ACM/IEEE Design Automation Conference (DAC)},
  year      = {2026},
  pages     = {XXX-XXX},
  doi       = {10.1145/...},
}`;
```

Use a **template literal** (backtick string) so newlines are preserved. The
`<BibTeX/>` component renders this verbatim and provides a copy-to-clipboard
button.

### m. Update authors / affiliations

```js
export const AUTHORS = [
  { name: 'Razine Moundir Ghorab', affiliations: ['1'], corresponding: true, email: 'moundir.ghorab@bsc.es' },
  { name: 'Emanuele Parisi',       affiliations: ['1'] },
  // ...
];

export const AFFILIATIONS = [
  { id: '1', name: 'Barcelona Supercomputing Center' },
  { id: '2', name: 'Universitat Politècnica de Catalunya' },
];
```

`affiliations` is an array of `id` strings that match `AFFILIATIONS[].id`. If a
person has both BSC and UPC affiliations, write `affiliations: ['1', '2']` —
the footer will render `Name¹,²`.

### n. Tweak colors / theme

**File:** `src/index.css` (top of the file)

```css
:root {
  --nst-primary:    #1f2a44;   /* dark navy — hero, headings, table headers */
  --nst-accent:     #d97706;   /* amber — highlights, news dates, hover */
  --nst-soft-bg:    #f7f8fb;   /* light gray — feature cards, pipeline bg */
  --nst-border:     #e5e7eb;   /* table borders, dividers */
  --nst-text-muted: #5b6478;   /* secondary text */
}
```

Change a hex code → entire site re-themes. For more invasive changes (e.g.
hero gradient, table layout) edit `src/App.css` — the relevant CSS classes are
named after the component (`.hero-band`, `.bench-table`, `.feature-card`,
etc.).

---

## Deploying to GitHub Pages

The first deployment has a few one-time steps. Subsequent deploys are a single
command.

### One-time: create the GitHub repo

1. Create a **public** GitHub repository, e.g. `<your-username>/notsotiny`.
   *(You picked "project subpath" hosting, so the URL will be
   `https://<your-username>.github.io/notsotiny/`. The repo can be named
   anything; the URL path matches the repo name.)*

2. From inside the `notsotiny.github.io/` folder, link it to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NotSoTiny website"
   git branch -M main
   git remote add origin git@github.com:<your-username>/notsotiny.git
   git push -u origin main
   ```

3. **In the GitHub repo Settings → Pages:**
   - Source: **Deploy from a branch**
   - Branch: **`gh-pages`** / **`/ (root)`**
   - Click Save. (The `gh-pages` branch will exist after your first deploy.)

### Every deploy after that

```bash
npm run deploy
```

That command:
1. runs `npm run build` (produces `dist/`),
2. uses the `gh-pages` package to push the contents of `dist/` to the
   `gh-pages` branch of your repo,
3. GitHub Pages picks up the change within ~30 seconds.

Visit `https://<your-username>.github.io/<repo-name>/` to see it live. (The
URL is shown in **Settings → Pages** in your repo.)

> **Important:** `npm run deploy` does **not** push your source code — only
> the built `dist/`. You should **also** push your source changes:
> ```bash
> git add .
> git commit -m "Update leaderboard with TT11 results"
> git push
> ```
> Get into the habit of doing both. The `main` branch holds source; the
> `gh-pages` branch holds the compiled site.

### Deploying without GitHub Pages

`npm run build` produces a `dist/` folder of plain static files. Drop it on
any static host:

- **Netlify / Vercel / Cloudflare Pages:** connect the GitHub repo, set the
  build command to `npm run build` and the publish directory to `dist`.
- **S3 / nginx / Apache:** copy the `dist/` folder to the web root.
- **University web server (e.g. BSC):** SCP `dist/` over.

Because `vite.config.js` uses `base: './'`, no rebuild is needed when moving
between hosts.

---

## Custom domain

If BSC (or anywhere else) gives you a domain like `notsotiny.bsc.es`:

1. Create a `public/CNAME` file containing **just the domain on one line**,
   no `https://`:
   ```text
   notsotiny.bsc.es
   ```
2. Configure DNS at the domain registrar:
   - For an apex domain (`notsotiny.bsc.es`): four `A` records pointing at
     GitHub's Pages IPs. See
     [GitHub's docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
   - For a subdomain: a single `CNAME` record pointing at
     `<your-username>.github.io`.
3. `npm run deploy` again. The CNAME is included in the build.
4. In **Settings → Pages → Custom domain**, enter the domain and tick
   **Enforce HTTPS** once the certificate provisions (~10 minutes).

---

## Maintenance playbook

A practical guide for "what do I do when X happens?"

### When you receive the camera-ready arXiv URL

1. Edit `src/constants.js` → replace `paperArxiv` TODO with the real URL.
2. Update `BIBTEX` if the citation format changed (year, pages, DOI).
3. Update `NEWS` with a "Paper now on arXiv" entry.
4. `npm run dev` to verify, then `git commit -am "Add arXiv link"` and
   `npm run deploy`.

### When the GitHub code repo or HF dataset is published

Same workflow as above: edit `LINKS.github` / `LINKS.hfDataset` in
`src/constants.js`.

### When a new Tiny Tapeout shuttle is integrated

1. Add the per-shuttle CSV in `public/data/leaderboard_<shuttle>.csv`.
2. Register the shuttle id+label in `SHUTTLES` (in `src/constants.js`).
3. Recompute and update `leaderboard_all.csv` (the aggregate).
4. Add a News entry (`NEWS` array): `"Shuttle XYZ added — N tasks"`.
5. `npm run dev` → verify → `git commit` → `npm run deploy`.

### When you evaluate a new model

1. Append a row to **every** CSV (or at least the aggregate) in
   `public/data/`.
2. `npm run dev` → check sort order → deploy.

### Periodic tasks

| Cadence | Task |
|---|---|
| Per Tiny Tapeout release (~ every 3 months) | Add new shuttle CSV, refresh `_all` aggregate, update News. |
| Per major model release (Claude N, GPT-N, Llama N) | Add a row to every CSV. |
| Yearly | `npm outdated` to see dependency updates; `npm update` for minor bumps; bump the year in the footer if you embedded one. |

### Versioning the benchmark

If you do a major benchmark refresh (e.g. drop the oldest shuttles, switch
methodology), consider:

- Tagging the previous state in git: `git tag v1-DAC-camera-ready`.
- Keeping the old leaderboard CSVs around (e.g. `leaderboard_v1_all.csv`) so
  visitors can still browse pre-refresh results.
- Adding a release-date dropdown similar to LiveBench's slider — happy to wire
  it in when you reach that point.

### Backups

The GitHub repo **is** the backup — `git push` regularly. There is no
database to dump, no environment file with secrets, no API keys. If the GH
repo and the `gh-pages` branch are both pushed, you can rebuild from any
machine.

---

## Troubleshooting

**`command not found: nvm` after opening a new terminal.**

Your shell is not auto-sourcing `~/.bashrc`. Run:

```bash
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
```

Or check the bottom of your `~/.bashrc` — the nvm install should have appended
~3 lines there.

---

**`command not found: npm` even though `node --version` works.**

The Cursor-bundled `node` is shadowing nvm's. Force nvm's bin path to the
front:

```bash
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
nvm use --lts
export PATH="$HOME/.nvm/versions/node/$(nvm version)/bin:$PATH"
```

---

**`Port 5173 is already in use`.**

Another `vite` is still running. Either:

- find and kill it: `pkill -f vite`, or
- start the dev server on a different port: `npm run dev -- --port 5174`.

---

**Edits to a CSV don't show up.**

- Make sure you saved it.
- Hard-refresh the browser (`Ctrl+Shift+R`).
- Check the browser DevTools Console for a 404 — the file path is
  case-sensitive on Linux / GitHub Pages: `leaderboard_TT06.csv` ≠
  `leaderboard_tt06.csv`.

---

**`npm run deploy` succeeds but the live site shows 404.**

- Wait 1 minute — GitHub Pages can be slow to refresh on first deploy.
- Check **Settings → Pages**: the source must be set to `gh-pages` branch /
  `(root)`.
- Make sure `package.json` has `"homepage": "."` (it does by default; only
  change this if you really know you need an absolute path).

---

**Numbers in the leaderboard are right-aligned-but-broken / show as `NaN%`.**

The CSV cell isn't a plain number. Remove `%` signs, currency symbols, or
quotes from numeric columns. If the value is genuinely missing, leave the cell
empty — it renders as `—`.

---

**Bulma styles look weird after upgrading.**

Bulma 1.x changed some class names from 0.x. Either pin Bulma to the version
in `package.json`, or read the
[Bulma 1.0 migration guide](https://bulma.io/documentation/migration-from-09x-to-10x/).

---

## License and credits

- Site source code: MIT license (you can change this — add a `LICENSE` file).
- Site content (text, figures, leaderboard data): CC BY-SA 4.0.
- The page layout is inspired by the
  [LiveBench](https://livebench.ai) and
  [Nerfies](https://nerfies.github.io) project pages.
- Benchmark data sourced from the
  [Tiny Tapeout](https://tinytapeout.com) community — please credit them.

---

## Cheat sheet (print this)

```text
# install once
nvm install --lts
npm install

# run locally
npm run dev          # → http://localhost:5173/

# preview production build
npm run build
npm run preview      # → http://localhost:4173/

# deploy
npm run deploy       # builds + pushes dist/ to gh-pages branch
git push             # also push your source changes!

# files you'll edit 90% of the time
src/constants.js                              # links, news, authors, columns, shuttles, BibTeX
public/data/leaderboard_<shuttle>.csv         # leaderboard numbers
public/images/pipeline.svg                    # pipeline figure
```

If you get stuck: open `src/constants.js` and `public/data/README.md` first —
nine times out of ten the answer is in one of those two files.

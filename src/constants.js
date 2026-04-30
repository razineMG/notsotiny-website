// All user-editable site content lives in this file.
// Replace the TODO placeholders below as soon as the URLs are public.

export const LINKS = {
  paperArxiv: 'https://arxiv.org/abs/TODO',
  github: 'https://github.com/TODO/notsotiny',
  hfDataset: 'https://huggingface.co/datasets/TODO/notsotiny',
  submitIssue: 'https://github.com/TODO/notsotiny/issues',
  tinyTapeout: 'https://tinytapeout.com',
};

// Each shuttle keys a `public/data/leaderboard_<id>.csv` file.
// `id` must be filename-safe; `label` is what the user sees on the slider.
export const SHUTTLES = [
  { id: 'all',          label: 'All Shuttles', isAggregate: true },
  { id: 'TT06',         label: 'TT06' },
  { id: 'TT07',         label: 'TT07' },
  { id: 'TT08',         label: 'TT08' },
  { id: 'TT09',         label: 'TT09' },
  { id: 'TT10_IHP-02',  label: 'TT10 IHP-02' },
  { id: 'TT10_IHP-25a', label: 'TT10 IHP-25a' },
  { id: 'TTsky25a',     label: 'TTsky25a' },
];

export const DEFAULT_SHUTTLE_ID = 'all';

// Columns shown by default in the leaderboard. `accessor` matches the CSV header.
// `numeric: true` enables numeric sort + right-aligned cells.
// `format` controls cell rendering (e.g. percentage with 1 decimal).
export const COLUMNS = [
  { accessor: 'model',        label: 'Model',         numeric: false },
  { accessor: 'organization', label: 'Organization',  numeric: false },
  { accessor: 'params',       label: 'Params',        numeric: false },
  { accessor: 'context',      label: 'Context',       numeric: false },
  { accessor: 'stx',          label: 'STX (%)',       numeric: true, format: 'percent1' },
  { accessor: 'eqv',          label: 'EQV (%)',       numeric: true, format: 'percent1', highlight: true },
  { accessor: 'cov_mean',     label: 'Cov μ (%)',     numeric: true, format: 'percent1' },
];

// Default sort: descending EQV (the headline functional-correctness metric).
export const DEFAULT_SORT = { accessor: 'eqv', order: 'desc' };

export const NEWS = [
  {
    date: '2025-11',
    title: 'Accepted at DAC 2026',
    body: 'NotSoTiny will appear at the 63rd Design Automation Conference, July 26–29, 2026, Long Beach, CA.',
  },
  {
    date: '2025-11',
    title: 'Initial release: 1,112 module-completion tasks',
    body: 'First public release covers Tiny Tapeout shuttles TT06 through TTsky25a, deduplicated and verified with Yosys equivalence checking.',
  },
];

export const AUTHORS = [
  { name: 'Razine Moundir Ghorab', affiliations: ['1'], corresponding: true, email: 'moundir.ghorab@bsc.es' },
  { name: 'Emanuele Parisi',        affiliations: ['1'] },
  { name: 'Cristian Gutierrez-Gomez', affiliations: ['1'] },
  { name: 'Miquel Alberti-Binimelis', affiliations: ['1', '2'] },
  { name: 'Miquel Moreto',          affiliations: ['1', '2'] },
  { name: 'Dario Garcia-Gasulla',   affiliations: ['1'] },
  { name: 'Gokcen Kestor',          affiliations: ['1'] },
];

export const AFFILIATIONS = [
  { id: '1', name: 'Barcelona Supercomputing Center' },
  { id: '2', name: 'Universitat Politècnica de Catalunya' },
];

export const BIBTEX = `@inproceedings{ghorab2026notsotiny,
  title     = {NotSoTiny: A Large, Living Benchmark for RTL Code Generation},
  author    = {Ghorab, Razine Moundir and Parisi, Emanuele and Gutierrez-Gomez, Cristian
               and Alberti-Binimelis, Miquel and Moreto, Miquel
               and Garcia-Gasulla, Dario and Kestor, Gokcen},
  booktitle = {Proceedings of the 63rd ACM/IEEE Design Automation Conference (DAC)},
  year      = {2026},
  address   = {Long Beach, CA, USA},
}`;

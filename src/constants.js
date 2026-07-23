export const LINKS = {
  paperArxiv: 'https://arxiv.org/abs/2512.20823',
  github: 'https://github.com/HPAI-BSC/TuRTLe',
  hfDataset: 'https://huggingface.co/datasets/HPAI-BSC/NotSoTiny-25-12',
  submitIssue: 'https://github.com/HPAI-BSC/TuRTLe/issues',
  tinyTapeout: 'https://tinytapeout.com',
  turtleLeaderboard:
    'https://huggingface.co/spaces/HPAI-BSC/TuRTLe-Leaderboard',
};

export const LEADERBOARD_CSV_URL =
  'https://huggingface.co/spaces/HPAI-BSC/TuRTLe-Leaderboard/resolve/main/src/data/results_NotSoTiny-25-12.csv';

export const SHUTTLES = [
  { id: 'all',          label: 'All Shuttles (NST-12-25)', isAggregate: true },
  { id: 'TT06',         label: 'TT06',         hfLabel: 'TT06' },
  { id: 'TT07',         label: 'TT07',         hfLabel: 'TT07' },
  { id: 'TT08',         label: 'TT08',         hfLabel: 'TT08' },
  { id: 'TT09',         label: 'TT09',         hfLabel: 'TT09' },
  { id: 'TT10_IHP-02',  label: 'TT10 IHP-02',  hfLabel: 'TT10 IHP 02' },
  { id: 'TT10_IHP-25a', label: 'TT10 IHP-25a', hfLabel: 'TT10 IHP 25a' },
  { id: 'TTsky25a',     label: 'TTsky25a',     hfLabel: 'TTSky25a' },
];

export const DEFAULT_SHUTTLE_ID = 'all';

export const COLUMNS = [
  { accessor: 'model',     label: 'Model',     numeric: false },
  { accessor: 'stx',       label: 'STX (%)',   numeric: true, format: 'percent1' },
  { accessor: 'eqv',       label: 'EQV (%)',   numeric: true, format: 'percent1', highlight: true },
  { accessor: 'cov_mean',  label: 'Cov μ (%)', numeric: true, format: 'percent1' },
];

export const DEFAULT_SORT = { accessor: 'eqv', order: 'desc' };

export const NEWS = [
  {
    date: '2026-07',
    title: 'New release: NotSoTiny-26-07 (1,146 tasks)',
    body:
      'A new living-benchmark refresh is available: 1,146 deduplicated module-completion tasks sourced from the latest Tiny Tapeout shuttles.',
    href: 'https://huggingface.co/datasets/HPAI-BSC/NotSoTiny-26-07',
    linkLabel: 'View NotSoTiny-26-07 on Hugging Face',
  },
  {
    date: '2026-03',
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

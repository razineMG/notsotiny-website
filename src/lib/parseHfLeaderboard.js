import Papa from 'papaparse';
import { SHUTTLES } from '../constants.js';

const toNumber = (value) => {
  if (value === null || value === undefined) return null;
  const s = String(value).trim();
  if (!s || s === '-') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

const mean = (values) => {
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (nums.length === 0) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
};

/** Parse the TuRTLe wide CSV (2 header rows) into per-shuttle row maps. */
export function parseHfLeaderboardCsv(text) {
  const cleaned = text.replace(/^\uFEFF/, '');
  const { data: matrix } = Papa.parse(cleaned, {
    header: false,
    skipEmptyLines: true,
  });

  if (!matrix || matrix.length < 3) {
    throw new Error('HF leaderboard CSV is empty or missing header rows');
  }

  const shuttleHeader = matrix[0].map((c) => String(c ?? '').trim());
  const dataRows = matrix.slice(2).filter((row) =>
    row.some((cell) => String(cell ?? '').trim() !== ''),
  );

  const groups = [];
  for (let col = 1; col < shuttleHeader.length; col++) {
    const name = shuttleHeader[col];
    if (!name) continue;
    groups.push({ hfLabel: name, start: col });
  }

  const byHfLabel = {};
  for (const group of groups) {
    byHfLabel[group.hfLabel] = dataRows.map((row) => ({
      model: String(row[0] ?? '').trim(),
      stx: toNumber(row[group.start]),
      eqv: toNumber(row[group.start + 1]),
      cov_mean: toNumber(row[group.start + 2]),
    })).filter((r) => r.model);
  }

  const byShuttleId = {};
  for (const shuttle of SHUTTLES) {
    if (shuttle.isAggregate || !shuttle.hfLabel) continue;
    const rows = byHfLabel[shuttle.hfLabel];
    if (!rows) {
      throw new Error(
        `Shuttle "${shuttle.hfLabel}" not found in HF CSV (known: ${Object.keys(byHfLabel).join(', ')})`,
      );
    }
    byShuttleId[shuttle.id] = rows;
  }

  byShuttleId.all = buildAggregate(byShuttleId);
  return { byShuttleId, source: 'huggingface' };
}

function buildAggregate(byShuttleId) {
  const perModel = new Map();

  for (const [id, rows] of Object.entries(byShuttleId)) {
    if (id === 'all') continue;
    for (const row of rows) {
      if (!perModel.has(row.model)) {
        perModel.set(row.model, {
          model: row.model,
          stx: [],
          eqv: [],
          cov_mean: [],
        });
      }
      const bucket = perModel.get(row.model);
      bucket.stx.push(row.stx);
      bucket.eqv.push(row.eqv);
      bucket.cov_mean.push(row.cov_mean);
    }
  }

  return [...perModel.values()].map((b) => ({
    model: b.model,
    stx: mean(b.stx),
    eqv: mean(b.eqv),
    cov_mean: mean(b.cov_mean),
  }));
}

/** Classify fetch/parse failures for the UI. */
export function describeLeaderboardError(err) {
  const raw = err?.message || String(err);
  const lower = raw.toLowerCase();

  if (
    err?.name === 'TypeError' ||
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('load failed')
  ) {
    return {
      title: 'Leaderboard temporarily unavailable',
      detail:
        'This site could not reach Hugging Face to download the live results. Check your connection, disable blockers for huggingface.co, or try again in a moment.',
      technical: raw,
      kind: 'network',
    };
  }

  if (/http\s*[45]\d\d/i.test(raw)) {
    return {
      title: 'Leaderboard file not found on Hugging Face',
      detail:
        'The results CSV returned an error from Hugging Face. The Space may be updating, or the file path may have changed.',
      technical: raw,
      kind: 'http',
    };
  }

  return {
    title: 'Could not read leaderboard data',
    detail:
      'The results file was downloaded but could not be parsed. The CSV format on Hugging Face may have changed.',
    technical: raw,
    kind: 'parse',
  };
}

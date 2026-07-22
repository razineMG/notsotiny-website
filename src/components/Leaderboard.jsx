import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  COLUMNS,
  DEFAULT_SHUTTLE_ID,
  DEFAULT_SORT,
  LEADERBOARD_CSV_URL,
  LINKS,
  SHUTTLES,
} from '../constants.js';
import {
  describeLeaderboardError,
  parseHfLeaderboardCsv,
} from '../lib/parseHfLeaderboard.js';
import ShuttleSelector from './ShuttleSelector.jsx';

const formatCell = (value, format) => {
  if (value === null || value === undefined || value === '' || value === '-') return '—';
  if (format === 'percent1') {
    const n = typeof value === 'number' ? value : parseFloat(value);
    return Number.isNaN(n) ? '—' : `${n.toFixed(1)}%`;
  }
  return value;
};

const cmp = (a, b, accessor, order) => {
  const av = a[accessor];
  const bv = b[accessor];
  const aNull = av === null || av === undefined || av === '';
  const bNull = bv === null || bv === undefined || bv === '';
  if (aNull && bNull) return 0;
  if (aNull) return 1;
  if (bNull) return -1;

  let res;
  if (typeof av === 'number' && typeof bv === 'number') {
    res = av - bv;
  } else {
    res = String(av).localeCompare(String(bv), undefined, { numeric: true });
  }
  return order === 'asc' ? res : -res;
};

async function loadFromHuggingFace() {
  let res;
  try {
    res = await fetch(LEADERBOARD_CSV_URL);
  } catch (err) {
    throw err;
  }
  if (!res.ok) {
    throw new Error(`HF CSV HTTP ${res.status}`);
  }
  const text = await res.text();
  return parseHfLeaderboardCsv(text);
}

export default function Leaderboard() {
  const [shuttleId, setShuttleId] = useState(DEFAULT_SHUTTLE_ID);
  const [byShuttleId, setByShuttleId] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorInfo, setErrorInfo] = useState(null);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [query, setQuery] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => {
    setReloadToken((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setErrorInfo(null);
      try {
        const parsed = await loadFromHuggingFace();
        if (cancelled) return;
        setByShuttleId(parsed.byShuttleId);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        console.warn('HF leaderboard fetch failed:', err);
        setErrorInfo(describeLeaderboardError(err));
        setByShuttleId(null);
        setRows([]);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  useEffect(() => {
    if (!byShuttleId) return;
    setRows(byShuttleId[shuttleId] || []);
  }, [byShuttleId, shuttleId]);

  const filteredSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? rows.filter((r) => String(r.model || '').toLowerCase().includes(q))
      : rows;
    return [...filtered].sort((a, b) => cmp(a, b, sort.accessor, sort.order));
  }, [rows, sort, query]);

  const handleSort = (accessor) => {
    setSort((prev) => {
      if (prev.accessor === accessor) {
        return { accessor, order: prev.order === 'desc' ? 'asc' : 'desc' };
      }
      const col = COLUMNS.find((c) => c.accessor === accessor);
      return { accessor, order: col?.numeric ? 'desc' : 'asc' };
    });
  };

  const selectedShuttle = SHUTTLES.find((s) => s.id === shuttleId);

  return (
    <div>
      <ShuttleSelector selectedId={shuttleId} onChange={setShuttleId} />

      {!loading && !errorInfo && (
        <div className="notice">
          Live results from the{' '}
          <a href={LINKS.turtleLeaderboard} target="_blank" rel="noreferrer">
            TuRTLe Leaderboard
          </a>
          {selectedShuttle && !selectedShuttle.isAggregate && (
            <>
              {' '}
              — showing <strong>{selectedShuttle.label}</strong>
            </>
          )}
          {selectedShuttle?.isAggregate && (
            <> — <strong>{selectedShuttle.label}</strong> is the unweighted mean across shuttles</>
          )}
          .
        </div>
      )}

      {!loading && !errorInfo && (
        <div className="field" style={{ maxWidth: 320, margin: '0 0 1rem' }}>
          <div className="control has-icons-left">
            <input
              type="text"
              className="input"
              placeholder="Search model…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="icon is-small is-left">
              <i className="fa-solid fa-magnifying-glass" />
            </span>
          </div>
        </div>
      )}

      {loading && <p>Loading leaderboard from Hugging Face…</p>}

      {errorInfo && (
        <div className="notice notice-error" role="alert">
          <p className="notice-error-title">
            <i className="fa-solid fa-triangle-exclamation" aria-hidden />{' '}
            {errorInfo.title}
          </p>
          <p>{errorInfo.detail}</p>
          <p>
            You can still open the{' '}
            <a href={LINKS.turtleLeaderboard} target="_blank" rel="noreferrer">
              TuRTLe Leaderboard
            </a>{' '}
            or the{' '}
            <a href={LEADERBOARD_CSV_URL} target="_blank" rel="noreferrer">
              raw results CSV
            </a>{' '}
            on Hugging Face.
          </p>
          <p className="notice-error-tech">{errorInfo.technical}</p>
          <button type="button" className="button is-small is-rounded" onClick={retry}>
            <span className="icon is-small">
              <i className="fa-solid fa-rotate-right" />
            </span>
            <span>Retry</span>
          </button>
        </div>
      )}

      {!loading && !errorInfo && (
        <div className="bench-table-wrap">
          <table className="bench-table">
            <thead>
              <tr>
                {COLUMNS.map((col) => {
                  const isActive = sort.accessor === col.accessor;
                  return (
                    <th
                      key={col.accessor}
                      className="sortable"
                      style={col.numeric ? { textAlign: 'right' } : undefined}
                      onClick={() => handleSort(col.accessor)}
                    >
                      {col.label}
                      <span className={`sort-arrow ${isActive ? 'active' : ''}`}>
                        {isActive ? (sort.order === 'asc' ? '▲' : '▼') : '▲▼'}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredSorted.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} style={{ textAlign: 'center', color: '#6b7280' }}>
                    No results.
                  </td>
                </tr>
              ) : (
                filteredSorted.map((row, idx) => (
                  <tr key={`${row.model}-${idx}`}>
                    {COLUMNS.map((col) => (
                      <td
                        key={col.accessor}
                        className={[
                          col.numeric ? 'numeric' : '',
                          col.highlight ? 'highlight' : '',
                        ].filter(Boolean).join(' ')}
                      >
                        {formatCell(row[col.accessor], col.format)}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

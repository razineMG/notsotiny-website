import { useEffect, useMemo, useState } from 'react';
import Papa from 'papaparse';
import {
  COLUMNS,
  DEFAULT_SHUTTLE_ID,
  DEFAULT_SORT,
  SHUTTLES,
} from '../constants.js';
import ShuttleSelector from './ShuttleSelector.jsx';

const formatCell = (value, format) => {
  if (value === null || value === undefined || value === '') return '—';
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

export default function Leaderboard() {
  const [shuttleId, setShuttleId] = useState(DEFAULT_SHUTTLE_ID);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const url = `${import.meta.env.BASE_URL}data/leaderboard_${shuttleId}.csv`;
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Could not load ${url} (HTTP ${r.status})`);
        return r.text();
      })
      .then((text) => {
        if (cancelled) return;
        Papa.parse(text, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (result) => {
            if (cancelled) return;
            setRows(result.data);
            setLoading(false);
          },
        });
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e.message);
        setRows([]);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shuttleId]);

  const filteredSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? rows.filter(
          (r) =>
            String(r.model || '').toLowerCase().includes(q) ||
            String(r.organization || '').toLowerCase().includes(q),
        )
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

      {!selectedShuttle?.isAggregate && !loading && rows.length > 0 && (
        <div className="notice">
          Showing results for <strong>{selectedShuttle.label}</strong>. Per-shuttle numbers are
          provisional — replace <code>public/data/leaderboard_{shuttleId}.csv</code> with the final
          values when available.
        </div>
      )}

      <div className="field" style={{ maxWidth: 320, margin: '0 0 1rem' }}>
        <div className="control has-icons-left">
          <input
            type="text"
            className="input"
            placeholder="Search model or organization…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className="icon is-small is-left">
            <i className="fa-solid fa-magnifying-glass" />
          </span>
        </div>
      </div>

      {loading && <p>Loading leaderboard…</p>}
      {error && (
        <div className="notice" style={{ background: '#fee2e2', borderColor: '#dc2626', color: '#991b1b' }}>
          Failed to load leaderboard data: {error}
        </div>
      )}

      {!loading && !error && (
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

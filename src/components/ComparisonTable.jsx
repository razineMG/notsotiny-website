// Numbers are taken directly from Table 1 of the NotSoTiny paper.
const ROWS = [
  { name: 'VeriGen',     samples: 17,     locs: 17.05,  complexity: 2.12,  living: false, ref: 'https://arxiv.org/abs/2308.00708' },
  { name: 'VerilogEval', samples: 158,    locs: 16.58,  complexity: 2.22,  living: false, ref: 'https://arxiv.org/abs/2309.07544' },
  { name: 'RTLLM',       samples: 53,     locs: 37.73,  complexity: 6.01,  living: false, ref: 'https://arxiv.org/abs/2308.05345' },
  { name: 'CVDP cid02',  samples: 94,     locs: 71.09,  complexity: 6.52,  living: false, ref: 'https://arxiv.org/abs/2506.14074' },
  { name: 'RealBench',   samples: 67,     locs: 192.03, complexity: 50.90, living: false, ref: 'https://arxiv.org/abs/2507.16200' },
  { name: 'NotSoTiny',   samples: 1112,   locs: 118.07, complexity: 21.90, living: true,  highlight: true },
];

const fmt = (n, digits = 2) => Number(n).toFixed(digits);

export default function ComparisonTable() {
  return (
    <div className="bench-table-wrap">
      <table className="bench-table">
        <thead>
          <tr>
            <th>Benchmark</th>
            <th style={{ textAlign: 'right' }}>Samples</th>
            <th style={{ textAlign: 'right' }}>Avg. LOCs</th>
            <th style={{ textAlign: 'right' }}>Complexity</th>
            <th style={{ textAlign: 'center' }}>Living</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name} style={r.highlight ? { background: '#fef3c7' } : undefined}>
              <td>
                {r.ref ? (
                  <a href={r.ref} target="_blank" rel="noreferrer">{r.name}</a>
                ) : (
                  r.name
                )}
                {r.highlight && <strong> ←</strong>}
              </td>
              <td className="numeric">{r.samples.toLocaleString()}</td>
              <td className="numeric">{fmt(r.locs)}</td>
              <td className="numeric">{fmt(r.complexity)}</td>
              <td style={{ textAlign: 'center' }}>
                {r.living ? (
                  <span style={{ color: '#15803d' }}>
                    <i className="fa-solid fa-check" /> Yes
                  </span>
                ) : (
                  <span style={{ color: '#9ca3af' }}>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

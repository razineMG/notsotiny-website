import { SHUTTLES } from '../constants.js';

export default function ShuttleSelector({ selectedId, onChange }) {
  return (
    <div className="shuttle-controls">
      <div className="pill-group" role="tablist" aria-label="Tiny Tapeout shuttle selector">
        {SHUTTLES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={selectedId === s.id}
            className={`pill ${selectedId === s.id ? 'active' : ''}`}
            onClick={() => onChange(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

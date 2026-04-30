const FEATURES = [
  {
    icon: 'fa-cubes',
    title: 'Structurally rich',
    body:
      '1,112 deduplicated module-completion tasks derived from real Tiny Tapeout designs — an order of magnitude larger than prior RTL benchmarks.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Contamination-resilient',
    body:
      'Built as a living benchmark: each new Tiny Tapeout shuttle adds fresh designs that mitigate training-data leakage.',
  },
  {
    icon: 'fa-circle-check',
    title: 'Formally verified',
    body:
      'Outputs are graded with Yosys equivalence checking (combinational SAT + bounded k-induction), not flaky testbenches.',
  },
  {
    icon: 'fa-puzzle-piece',
    title: 'Context-aware',
    body:
      'Each task hides a single module and asks the model to infer behaviour from the surrounding implementation — mirroring real engineering.',
  },
];

export default function Intro() {
  return (
    <>
      <h2 className="section-title">Introducing NotSoTiny</h2>
      <p className="section-subtitle">
        LLMs have shown early promise on RTL code generation, but prior benchmarks are small,
        narrowly scoped, and increasingly contaminated. NotSoTiny addresses all three issues.
      </p>
      <div className="feature-grid">
        {FEATURES.map((f) => (
          <div className="feature-card" key={f.title}>
            <h4>
              <span className="icon"><i className={`fa-solid ${f.icon}`} /></span>
              {f.title}
            </h4>
            <p>{f.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}

import { Link } from 'react-router-dom';
import News from '../components/News.jsx';
import Pipeline from '../components/Pipeline.jsx';
import ComparisonTable from '../components/ComparisonTable.jsx';

export default function Details() {
  return (
    <>
      <section className="section section-top" id="overview">
        <div className="container is-max-desktop">
          <Link to="/" className="back-link">
            <i className="fa-solid fa-arrow-left" /> Back to home
          </Link>
          <h2 className="section-title">Overview</h2>
          <div className="prose">
            <p>
              Large language models have shown early promise on RTL code generation, but existing
              benchmarks fail to capture the structural complexity, verification rigor, and
              contamination resilience of realistic hardware design workflows. <strong>NotSoTiny</strong>{' '}
              addresses these gaps with three contributions:
            </p>
            <ol>
              <li>
                <strong>Scale and complexity.</strong> 1,112 deduplicated module-completion tasks
                derived from real Tiny Tapeout designs &mdash; an order of magnitude larger and
                roughly 3&times; more structurally complex than prior RTL benchmarks.
              </li>
              <li>
                <strong>Rigorous evaluation.</strong> Formal equivalence checking with Yosys
                (combinational SAT&nbsp;+ bounded <em>k</em>-induction) replaces flaky testbench-based
                grading, exposing functional bugs that simulation routinely misses.
              </li>
              <li>
                <strong>Contamination resilience.</strong> A periodic refresh pipeline ingests new
                Tiny Tapeout shuttles as they ship, keeping evaluation data ahead of LLM training
                data.
              </li>
            </ol>
            <p>
              Even state-of-the-art LLMs achieve only <strong>~20% functional correctness</strong>{' '}
              on NotSoTiny &mdash; a stark contrast to the 80&ndash;95% pass rates seen on prior
              benchmarks &mdash; establishing it as a reliable signal of progress in RTL generation.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="news">
        <div className="container is-max-desktop">
          <h2 className="section-title">News</h2>
          <News />
        </div>
      </section>

      <section className="section" id="pipeline">
        <div className="container is-max-desktop">
          <h2 className="section-title">Benchmark Construction</h2>
          <p className="section-subtitle">
            An automated pipeline crawls Tiny Tapeout shuttles, deduplicates designs, and turns each
            project into a contextual module-completion task. Outputs are graded via formal
            equivalence checking with Yosys.
          </p>
          <Pipeline />
        </div>
      </section>

      <section className="section" id="comparison">
        <div className="container is-max-desktop">
          <h2 className="section-title">Compared to Prior Benchmarks</h2>
          <p className="section-subtitle">
            NotSoTiny is roughly an order of magnitude larger than prior RTL benchmarks and contains
            samples that are ~3&times; more structurally complex on average.
          </p>
          <ComparisonTable />
        </div>
      </section>

      <section className="section">
        <div className="container is-max-desktop has-text-centered">
          <Link to="/" className="button is-rounded is-medium">
            <span className="icon"><i className="fa-solid fa-medal" /></span>
            <span>See the leaderboard</span>
          </Link>
        </div>
      </section>
    </>
  );
}

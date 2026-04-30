import './App.css';
import Hero from './components/Hero.jsx';
import Intro from './components/Intro.jsx';
import News from './components/News.jsx';
import Pipeline from './components/Pipeline.jsx';
import ComparisonTable from './components/ComparisonTable.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import BibTeX from './components/BibTeX.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="App">
      <Hero />

      <section className="section">
        <div className="container is-max-desktop">
          <Intro />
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
            project into a contextual module-completion task. Outputs are graded via formal equivalence
            checking with Yosys.
          </p>
          <Pipeline />
        </div>
      </section>

      <section className="section" id="comparison">
        <div className="container is-max-desktop">
          <h2 className="section-title">Compared to Prior Benchmarks</h2>
          <p className="section-subtitle">
            NotSoTiny is roughly an order of magnitude larger than prior RTL benchmarks and contains
            samples that are ~3× more structurally complex on average.
          </p>
          <ComparisonTable />
        </div>
      </section>

      <section className="section" id="leaderboard">
        <div className="container is-max-desktop">
          <h2 className="section-title">Leaderboard</h2>
          <p className="section-subtitle">
            Functional correctness is measured via formal equivalence checking (EQV). Use the slider to
            inspect results per Tiny Tapeout shuttle, or stay on <em>All Shuttles</em> for the aggregate.
          </p>
          <Leaderboard />
        </div>
      </section>

      <section className="section" id="bibtex">
        <div className="container is-max-desktop">
          <h2 className="section-title">BibTeX</h2>
          <BibTeX />
        </div>
      </section>

      <Footer />
    </div>
  );
}

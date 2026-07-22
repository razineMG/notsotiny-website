import Hero from '../components/Hero.jsx';
import Intro from '../components/Intro.jsx';
import Leaderboard from '../components/Leaderboard.jsx';
import BibTeX from '../components/BibTeX.jsx';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container is-max-desktop">
          <Intro />
        </div>
      </section>

      <section className="section" id="leaderboard">
        <div className="container is-max-desktop">
          <h2 className="section-title">Leaderboard</h2>
          <p className="section-subtitle">
            Functional correctness is measured via formal equivalence checking (EQV). Use the slider
            to inspect results per Tiny Tapeout shuttle, or stay on{' '}
            <em>All Shuttles (NST-12-25)</em> for the aggregate.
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
    </>
  );
}

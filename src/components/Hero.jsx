import { Link } from 'react-router-dom';
import { LINKS } from '../constants.js';

const scrollTo = (id) => () => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero() {
  return (
    <section className="hero-band">
      <div className="container is-max-desktop">
        <span className="badge">Accepted at DAC 2026</span>
        <h1 className="name">NotSoTiny</h1>
        <p className="tagline">
          A large, living benchmark for RTL code generation — built from real Tiny Tapeout designs
          and graded with formal equivalence checking.
        </p>

        <div className="button-row">
          <button type="button" className="button is-rounded" onClick={scrollTo('leaderboard')}>
            <span className="icon"><i className="fa-solid fa-medal" /></span>
            <span>Leaderboard</span>
          </button>

          <Link to="/details" className="button is-rounded">
            <span className="icon"><i className="fa-solid fa-circle-info" /></span>
            <span>About the benchmark</span>
          </Link>

          <a className="button is-rounded" href={LINKS.paperArxiv} target="_blank" rel="noreferrer">
            <span className="icon"><i className="fa-regular fa-file-lines" /></span>
            <span>Paper</span>
          </a>

          <a className="button is-rounded" href={LINKS.github} target="_blank" rel="noreferrer">
            <span className="icon"><i className="fa-brands fa-github" /></span>
            <span>Code</span>
          </a>

          <a className="button is-rounded" href={LINKS.hfDataset} target="_blank" rel="noreferrer">
            <span className="icon"><i className="fa-solid fa-database" /></span>
            <span>Dataset</span>
          </a>

          <button type="button" className="button is-rounded" onClick={scrollTo('bibtex')}>
            <span className="icon"><i className="fa-solid fa-quote-right" /></span>
            <span>Cite</span>
          </button>
        </div>
      </div>
    </section>
  );
}

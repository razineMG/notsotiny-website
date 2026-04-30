import { AFFILIATIONS, AUTHORS, LINKS } from '../constants.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container is-max-desktop">
        <div className="author-list">
          {AUTHORS.map((a, idx) => (
            <span key={a.name}>
              {a.email ? (
                <a href={`mailto:${a.email}`}>{a.name}</a>
              ) : (
                a.name
              )}
              <sup>{a.affiliations.join(',')}</sup>
              {idx < AUTHORS.length - 1 ? ', ' : ''}
            </span>
          ))}
        </div>

        <div className="affiliations">
          {AFFILIATIONS.map((aff) => (
            <span key={aff.id} style={{ marginRight: '0.75rem' }}>
              <sup>{aff.id}</sup> {aff.name}
            </span>
          ))}
        </div>

        <div className="meta">
          <p>
            Data sourced from the{' '}
            <a href={LINKS.tinyTapeout} target="_blank" rel="noreferrer">
              Tiny Tapeout
            </a>{' '}
            community. Site licensed under{' '}
            <a href="http://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
              CC BY-SA 4.0
            </a>
            . Layout inspired by{' '}
            <a href="https://livebench.ai" target="_blank" rel="noreferrer">
              LiveBench
            </a>{' '}
            and{' '}
            <a href="https://nerfies.github.io" target="_blank" rel="noreferrer">
              Nerfies
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

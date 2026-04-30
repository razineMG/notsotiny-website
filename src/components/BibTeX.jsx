import { useState } from 'react';
import { BIBTEX } from '../constants.js';

export default function BibTeX() {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore — clipboard may be unavailable on http */
    }
  };

  return (
    <div className="bibtex-wrap">
      <button type="button" className="copy-button" onClick={onCopy}>
        <i className={`fa-regular ${copied ? 'fa-circle-check' : 'fa-copy'}`} />{' '}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre className="bibtex-block">
        <code>{BIBTEX}</code>
      </pre>
    </div>
  );
}

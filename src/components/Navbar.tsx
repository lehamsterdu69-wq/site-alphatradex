import { useState } from 'react';
import { NAV_LINKS, SITE } from '../data/content';
import '../styles/navbar.css';

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar" data-open={open} aria-label="Primary">
      <a className="navbar__brand" href="#top" onClick={() => setOpen(false)}>
        <span className="dot" aria-hidden />
        AlphaTradeX
      </a>

      <ul className="navbar__links">
        {NAV_LINKS.filter((l) => !l.external).map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      <a
        className="navbar__cta"
        href={SITE.repo}
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      <button
        className="navbar__toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
      </button>

      {open && (
        <div className="navbar__mobile" role="menu">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              role="menuitem"
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;

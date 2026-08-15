import { FINAL_CTA, DISCLAIMER, SITE } from '../data/content';
import '../styles/sections.css';

export function FinalCTA() {
  return (
    <section className="finalcta">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="finalcta__title">{FINAL_CTA.title}</h2>
        <p className="finalcta__sub">{FINAL_CTA.subtitle}</p>
        <a
          className="btn btn--primary"
          href={FINAL_CTA.cta.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {FINAL_CTA.cta.label}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export function Disclaimer() {
  return (
    <section className="container">
      <p className="disclaimer">{DISCLAIMER}</p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <span className="dot" aria-hidden />
              AlphaTradeX
            </div>
            <p className="footer__meta">{SITE.description}</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a href={SITE.repo} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#how">How it works</a>
            <a href="#risk">Risk</a>
            <a href="#monitoring">Monitoring</a>
            <a href="#opensource">Open Source</a>
          </nav>
        </div>
        <div className="footer__bottom">
          <span>{SITE.license}</span>
          <span>Do anything just gain.</span>
        </div>
      </div>
    </footer>
  );
}

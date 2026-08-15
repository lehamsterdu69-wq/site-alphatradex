import { RISK, MONITORING } from '../data/content';
import '../styles/sections.css';

export function RiskManagement() {
  return (
    <section id="risk" className="sec sec--dark">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">{RISK.eyebrow}</span>
          <h2 className="sec__title">{RISK.title}</h2>
        </div>
        <div className="grid grid--3">
          {RISK.items.map((it, i) => (
            <article className="card" key={it.name}>
              <span className="card__num">0{i + 1}</span>
              <h3 className="card__title">{it.name}</h3>
              <p className="card__body">{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Monitoring() {
  return (
    <section id="monitoring" className="sec sec--paper">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">{MONITORING.eyebrow}</span>
          <h2 className="sec__title">{MONITORING.title}</h2>
        </div>
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="grid" style={{ gap: 18 }}>
            {MONITORING.items.map((it) => (
              <article className="card" key={it.name}>
                <h3 className="card__title">{it.name}</h3>
                <p className="card__body">{it.body}</p>
              </article>
            ))}
          </div>

          <div className="dash" aria-label="Simulated demonstration dashboard">
            <div className="dash__head">
              <span className="dash__dot" aria-hidden />
              alphatradex — live supervision (demo)
            </div>
            <div className="dash__rows">
              {MONITORING.dashboard.map((row) => (
                <div className="dash__row" key={row.k}>
                  <span className="dash__k">{row.k}</span>
                  <span className={`dash__v ${String(row.v).startsWith('+') ? 'dash__v--pos' : ''}`}>
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
            <div className="dash__note">
              Simulated demo data — not real performance.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

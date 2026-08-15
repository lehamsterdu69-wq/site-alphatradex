import { OPENSOURCE, QUICK_START } from '../data/content';
import '../styles/sections.css';

export function OpenSource() {
  return (
    <section id="opensource" className="sec sec--dark">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">{OPENSOURCE.eyebrow}</span>
          <h2 className="sec__title">{OPENSOURCE.title}</h2>
          <p className="sec__intro">{OPENSOURCE.body}</p>
        </div>
        <div className="grid grid--2" style={{ alignItems: 'center' }}>
          <div className="grid grid--2" style={{ gap: 14 }}>
            {OPENSOURCE.stack.map((s) => (
              <article className="card" key={s}>
                <h3 className="card__title" style={{ margin: 0 }}>{s}</h3>
              </article>
            ))}
            <div style={{ gridColumn: '1 / -1' }}>
              <a
                className="btn btn--primary"
                href={OPENSOURCE.cta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {OPENSOURCE.cta.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="code" aria-label="Quick start commands">
            <div className="code__head">
              <span className="code__dots"><i /><i /><i /></span>
              quick start
            </div>
            <div className="code__body">
              {QUICK_START.steps.map((st, i) => (
                <div key={i}>
                  <span className="c">$ </span>
                  <span className="k">{st.cmd.split(' ')[0]}</span>
                  <span> {st.cmd.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
              <div className="code__env">
                {QUICK_START.env.map((e) => (
                  <div key={e}>
                    <span className="s">{e.split('=')[0]}</span>
                    <span>=</span>
                  </div>
                ))}
              </div>
              <div className="c" style={{ marginTop: 10 }}>{QUICK_START.note}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

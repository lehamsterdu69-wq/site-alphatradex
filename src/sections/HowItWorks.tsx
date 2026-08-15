import { Fragment } from 'react';
import { HOW } from '../data/content';
import '../styles/sections.css';

export function HowItWorks() {
  return (
    <section id="how" className="sec sec--paper">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">{HOW.eyebrow}</span>
          <h2 className="sec__title">{HOW.title}</h2>
          <p className="sec__intro">{HOW.intro}</p>
        </div>

        <div className="pipeline">
          {HOW.stages.map((s, i) => (
            <Fragment key={s.key}>
              <article className="card" key={s.key}>
                <span className="card__num">STAGE {i + 1}</span>
                <h3 className="card__title">{s.name}</h3>
                <p className="card__body">{s.role}</p>
                <ul className="card__list">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="card__result">{s.result}</div>
              </article>
              {i === 0 && (
                <div className="pipeline__arrow" aria-hidden>
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 10h34M30 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

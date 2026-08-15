import { AI } from '../data/content';
import '../styles/sections.css';

export function AISection() {
  return (
    <section id="ai" className="sec sec--paper">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">{AI.eyebrow}</span>
          <h2 className="sec__title">{AI.title}</h2>
          <p className="sec__intro">{AI.body}</p>
        </div>
        <div className="grid grid--2">
          <article className="card">
            <span className="card__num">DEFAULT</span>
            <h3 className="card__title">Gemini, by default</h3>
            <p className="card__body">{AI.tagline}</p>
            <div className="card__result">Gemini · OpenAI-compatible fallback</div>
          </article>
          <article className="card">
            <span className="card__num">REASONING</span>
            <h3 className="card__title">No forced technical data</h3>
            <p className="card__body">{AI.reasoning}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

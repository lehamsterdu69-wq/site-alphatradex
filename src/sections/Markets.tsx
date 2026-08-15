import { MARKETS } from '../data/content';
import '../styles/sections.css';

function MarketIcon({ i }: { i: number }) {
  const paths = [
    'M4 12h16M12 4v16', // forex: cross
    'M4 6h16M4 12h12M4 18h8', // stocks: bars
    'M12 3l7 12H5z M12 9l3 6h-6z', // commodities: stack
    'M3 12l4-7 5 4 4-2 5 9z', // indices: chart
  ];
  return (
    <svg className="market__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={paths[i] ?? paths[0]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Markets() {
  return (
    <section id="markets" className="sec sec--dark">
      <div className="container">
        <div className="sec__head">
          <span className="eyebrow">Supported Markets</span>
          <h2 className="sec__title">One system, four asset classes</h2>
        </div>
        <div className="grid grid--4">
          {MARKETS.map((m, i) => (
            <article className="market" key={m.name}>
              <MarketIcon i={i} />
              <h3 className="market__name">{m.name}</h3>
              <p className="market__desc">{m.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

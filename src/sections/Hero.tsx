import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { HERO } from '../data/content';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePointer } from '../hooks/usePointer';
import '../styles/hero.css';
import '../styles/hero-fallback.css';

const HeroExperience = lazy(() =>
  import('../three/HeroExperience').then((m) => ({ default: m.HeroExperience }))
);

function ArrowIcon({ d }: { d: string }) {
  return (
    <svg className="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const webgl = useWebGLSupport();
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const pointer = usePointer();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? scrolled / total : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const show3D = webgl === true;

  return (
    <section id="top" className="hero" ref={heroRef} aria-label="AlphaTradeX hero">
      <div className="hero__progress" style={{ width: `${progress * 100}%` }} />
      {show3D ? (
        <div className="hero__canvas">
          <Suspense fallback={null}>
            <HeroExperience
              progress={progress}
              cursor={{ x: pointer.x, y: pointer.y }}
              reducedMotion={reduced}
              isMobile={isMobile}
            />
          </Suspense>
        </div>
      ) : (
        webgl === false && (
          <div className="hero-fallback" role="img" aria-label="AlphaTradeX">
            <div className="hero-fallback__mark" aria-hidden>AT</div>
          </div>
        )
      )}

      <div className="hero__overlay">
        <div className="hero__inner">
          <span className="hero__eyebrow">Autonomous · Open Source · H24</span>
          <h1 className="hero__title">{HERO.title}</h1>
          <p className="hero__slogan">{HERO.subtitle}</p>
          <p className="hero__body">{HERO.body}</p>
          <div className="hero__cta">
            <a
              className="btn btn--primary"
              href={HERO.primary.href}
              target={HERO.primary.external ? '_blank' : undefined}
              rel={HERO.primary.external ? 'noopener noreferrer' : undefined}
            >
              {HERO.primary.label}
              <ArrowIcon d="M5 12h14M13 6l6 6-6 6" />
            </a>
            <a className="btn" href={HERO.secondary.href}>
              {HERO.secondary.label}
              <ArrowIcon d="M12 5v14M6 13l6 6 6-6" />
            </a>
          </div>
        </div>
      </div>

      {progress < 0.02 && (
        <div className="hero__scrollhint" aria-hidden>
          <span>Scroll</span>
          <span className="line" />
        </div>
      )}
    </section>
  );
}

import { useEffect, useRef } from 'react';

/**
 * Shared loader for Underground and Scale. The wordmark (Inter Tight 800, all caps) rises letter by letter at its
 * loading size while a rule draws beneath it, then shrinks into the top-left header position of the next screen,
 * where that screen shows the same wordmark at 24 px. The Underground rule is bone; the Scale rule is the Scale
 * signal, the only colour in the system. To replace it with final motion, swap this component: the sequence only
 * needs `onDone` to be called once.
 */
export function BrandLoader({ word, brand, duration, onDone }: { word: string; brand: 'underground' | 'scale'; duration: number; onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(() => done.current(), reduce ? 400 : duration);
    return () => window.clearTimeout(id);
  }, [duration]);

  const letters = [...word.toUpperCase()];
  const step = Math.min(50, (duration * 0.3) / letters.length);
  return (
    <div className={`brand-loader brand-loader--${brand}`} role="status" aria-label={`Loading ${word}`} style={{ ['--loader-ms' as string]: `${duration}ms` }}>
      <span className="brand-loader__mark" aria-hidden="true">
        <span className="brand-loader__word">
          {letters.map((ch, i) => (
            <span key={i} className="brand-loader__letter" style={{ animationDelay: `${i * step}ms` }}>
              {ch}
            </span>
          ))}
        </span>
        <span className="brand-loader__rule" />
      </span>
    </div>
  );
}

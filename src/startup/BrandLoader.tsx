import { useEffect, useRef } from 'react';

/**
 * Temporary typographic loader shared by Underground and Scale. The word rises into place letter by letter
 * while a hairline draws underneath, then the stage hands over. To replace it with the final motion design,
 * swap this component: the sequence only needs `onDone` to be called once.
 */
export function BrandLoader({ word, duration, onDone }: { word: string; duration: number; onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(() => done.current(), reduce ? 400 : duration);
    return () => window.clearTimeout(id);
  }, [duration]);

  const letters = [...word];
  const step = Math.min(50, (duration * 0.45) / letters.length);
  return (
    <div className="brand-loader" role="status" aria-label={`Loading ${word}`} style={{ ['--loader-ms' as string]: `${duration}ms` }}>
      <span className="brand-loader__word" aria-hidden="true">
        {letters.map((ch, i) => (
          <span key={i} className="brand-loader__letter" style={{ animationDelay: `${i * step}ms` }}>
            {ch}
          </span>
        ))}
      </span>
      <span className="brand-loader__rule" aria-hidden="true" />
    </div>
  );
}

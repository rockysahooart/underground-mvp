import { useEffect, useRef } from 'react';
import { Icon } from '../components/Icon';

/** Small product marks. Scale's is the only one in colour; the inactive products use the line greys. */
function ProductMark({ product }: { product: 'scale' | 'encore' | 'gear' }) {
  if (product === 'scale')
    return (
      <svg className="product-mark" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="15" width="5" height="7" fill="var(--signal)" />
        <rect x="9.5" y="9" width="5" height="13" fill="var(--signal)" />
        <rect x="17" y="2" width="5" height="20" fill="var(--signal)" />
      </svg>
    );
  if (product === 'encore')
    return (
      <svg className="product-mark" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" fill="none" stroke="var(--line-strong)" />
        <rect x="8" y="8" width="8" height="8" fill="var(--line)" />
      </svg>
    );
  return (
    <svg className="product-mark" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="10" width="20" height="4" fill="var(--line-strong)" />
      <rect x="10" y="2" width="4" height="20" fill="var(--line)" />
    </svg>
  );
}

const SOON = [
  { id: 'encore', name: 'Encore' },
  { id: 'gear', name: 'Gear' },
] as const;

/** Stage 02: choose an Underground product. Only Scale is available; Encore and Gear are shown but inert. */
export function ProductSelect({ onSelectScale }: { onSelectScale: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <main className="screen screen--no-nav startup-select">
      <h1 className="wordmark startup-header" tabIndex={-1} ref={title}>
        Underground
      </h1>
      <ul className="product-list" aria-label="Products">
        <li>
          <button type="button" className="product-row" onClick={onSelectScale}>
            <ProductMark product="scale" />
            <span className="product-row__text">
              <span className="t-l">Scale</span>
              <span className="c-secondary">Learn and teach music.</span>
            </span>
            <Icon name="chevron.right" size={16} />
          </button>
        </li>
        {SOON.map((p) => (
          <li key={p.id} className="product-row product-row--soon" aria-disabled="true">
            <ProductMark product={p.id} />
            <span className="product-row__text">
              <span className="t-l">{p.name}</span>
              <span className="c-secondary">Coming soon.</span>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}

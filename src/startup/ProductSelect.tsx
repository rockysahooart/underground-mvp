import { useEffect, useRef } from 'react';
import { Photo } from '../components/Photo';
import { Icon } from '../components/Icon';

const SOON = ['Encore', 'Gear'];

/** Stage 02: choose an Underground product. Only Scale is available; Encore and Gear are shown but inert. */
export function ProductSelect({ onSelectScale }: { onSelectScale: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <main className="screen screen--no-nav startup-select">
      <div className="stack">
        <h1 className="t-l" tabIndex={-1} ref={title}>
          Underground
        </h1>
        <button type="button" className="photo-card" onClick={onSelectScale}>
          <span className="photo-card__media">
            <Photo name="welcome" eager />
          </span>
          <span className="photo-card__text">
            <span className="t-m semibold">Scale</span>
            <span className="t-s c-secondary">Learn and teach music.</span>
          </span>
          <Icon name="chevron.right" size={16} />
        </button>
        <ul className="group startup-soon" aria-label="Coming soon">
          {SOON.map((name) => (
            <li key={name} className="spread startup-soon__row" aria-disabled="true">
              <span className="t-m semibold">{name}</span>
              <span className="t-s">Coming soon</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

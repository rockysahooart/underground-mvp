import { useEffect, useState } from 'react';
import App from '../app/App';
import { navigate } from '../router/hashRouter';
import { BrandLoader } from './BrandLoader';
import { ProductSelect } from './ProductSelect';
import { devRequested } from './resetEntry';
import { ScaleWelcome } from '../components/ScaleWelcome';
import { useDB } from '../data/store';
import * as sel from '../data/selectors';

/**
 * The startup sequence, kept apart from Scale:
 *   underground-loading → product-selection → scale-loading → scale-welcome → scale-app
 * The stage lives only in React state. It is never stored, so every load or refresh starts at the first stage.
 */
export type Stage = 'underground-loading' | 'product-selection' | 'scale-loading' | 'scale-welcome' | 'scale-app';

const HANDOVER_MS = 250;

export default function Startup() {
  const [stage, setStage] = useState<Stage>('underground-loading');
  const [leaving, setLeaving] = useState(false);
  const signedIn = !!sel.currentUser(useDB());

  /** Fade the current stage out, then show the next one. `hold` keeps the screen in place (the wordmark carries over). */
  const go = (next: Stage, hold = false) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hold) {
      setStage(next);
      return;
    }
    setLeaving(true);
    window.setTimeout(
      () => {
        setStage(next);
        setLeaving(false);
      },
      reduce ? 0 : HANDOVER_MS,
    );
  };

  /** Leave the sequence for Scale's existing flow: role choice for new visitors, the role home for signed-in ones. */
  const enter = (path: string) => {
    navigate(path, { replace: true, dir: 'none' });
    go('scale-app');
  };

  useEffect(() => {
    if (stage !== 'scale-app') document.title = stage === 'scale-loading' || stage === 'scale-welcome' ? 'Scale' : 'Underground';
    if (stage === 'scale-app' && devRequested) {
      const id = window.setTimeout(() => navigate(window.location.hash.replace(/^#/, '').split('?')[0] + '?dev', { replace: true, dir: 'none' }), 50);
      return () => window.clearTimeout(id);
    }
  }, [stage]);

  if (stage === 'scale-app') {
    return (
      <div className="startup-enter">
        <App />
      </div>
    );
  }
  return (
    <div className={`startup-stage${leaving ? ' is-leaving' : ''}`} key={stage === 'scale-welcome' ? 'scale-loading' : stage}>
      {stage === 'underground-loading' && <BrandLoader word="Underground" brand="underground" duration={1400} onDone={() => go('product-selection', true)} />}
      {stage === 'product-selection' && <ProductSelect onSelectScale={() => go('scale-loading')} />}
      {stage === 'scale-loading' && <BrandLoader word="Scale" brand="scale" duration={1300} onDone={() => go('scale-welcome', true)} />}
      {stage === 'scale-welcome' && <ScaleWelcome fromLoader onGetStarted={() => enter(signedIn ? '/' : '/start')} onSignIn={signedIn ? undefined : () => enter('/signin')} />}
    </div>
  );
}

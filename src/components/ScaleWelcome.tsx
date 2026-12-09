import { useEffect, useRef } from 'react';
import { Button } from './ui';

/**
 * The one Scale welcome: the SCALE wordmark in the header, one line, Get started (and Sign in for signed-out
 * visitors). Shown by the startup sequence right after the Scale loader, and by A01 inside the app (after signing
 * out). With `fromLoader`, the wordmark is already where the loader shrank it to; only the rest arrives.
 */
export function ScaleWelcome({ onGetStarted, onSignIn, fromLoader }: { onGetStarted: () => void; onSignIn?: () => void; fromLoader?: boolean }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <main className={`scale-welcome${fromLoader ? ' scale-welcome--from-loader' : ''}`}>
      <h1 className="wordmark startup-header" tabIndex={-1} ref={title}>
        Scale
      </h1>
      <div className="scale-welcome__foot">
        <span className="scale-welcome__rule" aria-hidden="true" />
        <p className="t-l scale-welcome__line">Learn music. Teach music.</p>
        <div className="scale-welcome__actions">
          <Button onClick={onGetStarted}>Get started</Button>
          {onSignIn && (
            <Button variant="gray" onClick={onSignIn}>
              Sign in
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}

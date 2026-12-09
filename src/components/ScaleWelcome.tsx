import { useEffect, useRef } from 'react';
import { Button } from './ui';

/**
 * The one Scale welcome: title, subtitle, Get started (and Sign in for signed-out visitors).
 * Shown by the startup sequence right after the Scale loader, and by A01 inside the app (after signing out),
 * so there is never a second, different welcome. With `fromLoader`, the wordmark stays exactly where the
 * loader left it: only the loader's rule fades and the subtitle and actions arrive.
 */
export function ScaleWelcome({ onGetStarted, onSignIn, fromLoader }: { onGetStarted: () => void; onSignIn?: () => void; fromLoader?: boolean }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <main className={`scale-welcome${fromLoader ? ' scale-welcome--from-loader' : ''}`}>
      <div className="brand-lockup">
        <h1 className="brand-loader__word" tabIndex={-1} ref={title}>
          Scale
        </h1>
        <div className="brand-lockup__below">
          {fromLoader && <span className="brand-loader__rule brand-lockup__rule" aria-hidden="true" />}
          <p className="t-m c-secondary brand-lockup__sub">Learn music. Teach music.</p>
        </div>
      </div>
      <div className="scale-welcome__actions">
        <Button onClick={onGetStarted}>Get started</Button>
        {onSignIn && (
          <Button variant="plain" onClick={onSignIn}>
            Sign in
          </Button>
        )}
      </div>
    </main>
  );
}

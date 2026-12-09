// One theme: the Underground ground. There is no light/dark choice (direction 3.0).

// Focus rings follow the input method: shown for keyboard use, hidden after a tap or click.
// Focus indicators stay fully available to keyboard and switch users (any key press restores them).
export function trackInputModality() {
  const root = document.documentElement;
  root.dataset.input = 'pointer';
  window.addEventListener('pointerdown', () => (root.dataset.input = 'pointer'), true);
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      // Typing into a field is not navigation; Tab and arrow keys are.
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && e.key.length === 1) return;
      root.dataset.input = 'keyboard';
    },
    true,
  );
}

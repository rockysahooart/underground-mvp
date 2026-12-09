// Appearance: light by default. Dark and "match device" are opt-in and remembered on this device.
// index.html applies the saved choice before first paint so there is no flash.
import { useSyncExternalStore } from 'react';

export type Appearance = 'light' | 'dark' | 'system';
const KEY = 'underground:appearance';
const listeners = new Set<() => void>();
const media = window.matchMedia('(prefers-color-scheme: dark)');

function read(): Appearance {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'dark' || v === 'system' ? v : 'light';
  } catch {
    return 'light';
  }
}

let current = read();

function apply() {
  const dark = current === 'dark' || (current === 'system' && media.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#000000' : '#F5F5F7');
}

media.addEventListener('change', () => current === 'system' && apply());
apply();

export function setAppearance(a: Appearance) {
  current = a;
  try {
    localStorage.setItem(KEY, a);
  } catch {
    /* storage unavailable: the choice lasts for this page only */
  }
  apply();
  listeners.forEach((l) => l());
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
  );
}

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

// Startup, step 0. Imported first in main.tsx, before the hash router reads the URL.
// Every page load starts the Underground sequence, so the previous Scale route is dropped here:
// whatever hash the URL carries (a bookmarked or refreshed Scale screen), the app will enter Scale at its
// normal entry point after the sequence. Demo data in localStorage is untouched.
// `?dev` (the demo tools) is remembered for this load only and reapplied once Scale opens.

const raw = window.location.hash.replace(/^#/, '');
export const devRequested = new URLSearchParams(raw.split('?')[1] ?? '').has('dev');

window.history.replaceState({ idx: 0 }, '', window.location.pathname + window.location.search + '#/');

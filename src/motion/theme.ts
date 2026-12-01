// Hell/Dunkel als zweiter Zustand der Seite. Die Wahl liegt in localStorage.theme
// (gleicher Schlüssel wie auf den anderen Seiten), ohne Wahl gilt die Systemeinstellung.
// Umschalten „schaltet“ wie der Seitenwechsel: der neue Zustand wischt von oben über den alten.
import { prefersReducedMotion } from '../engine';

declare global {
  interface Window { __theme?: () => void }
}

function apply() {
  window.__theme?.();
}

function toggle() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', next); } catch { /* privater Modus: gilt nur für diese Seite */ }
  if (prefersReducedMotion() || !document.startViewTransition) return apply();
  root.classList.add('theme-vt');
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'] },
      { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => {});
  vt.finished.finally(() => root.classList.remove('theme-vt'));
}

export function startTheme() {
  document.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest('[data-theme-toggle]')) toggle();
  });
}

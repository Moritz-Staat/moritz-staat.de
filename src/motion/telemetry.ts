// Telemetrie der Visualisierung. Misst die Animation selbst, nicht ein Modell:
// Tokens pro Sekunde (gleitendes Fenster 1 s), Annahmequote, Kontext (dekodierte Tokens auf dieser Seite).
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

const CTX_MAX = 28672;
const events: number[] = [];
let drafted = 0;
let accepted = 0;
let context = 0;
let lastActive = 0;

export const stats = {
  draft(n: number) { drafted += n; },
  accept(n: number) {
    accepted += n; context += n;
    const now = performance.now();
    for (let i = 0; i < n; i++) events.push(now);
    lastActive = now;
  },
  reject(_n: number) { lastActive = performance.now(); },
};

const fmt = (n: number) => n.toLocaleString('de-DE');

export function startTelemetry() {
  const reduced = prefersReducedMotion();
  let rate: HTMLElement | null, acc: HTMLElement | null, ctx: HTMLElement | null, state: HTMLElement | null, bar: HTMLElement | null;
  onPage(() => {
    rate = document.querySelector('[data-tm-rate]');
    acc = document.querySelector('[data-tm-acc]');
    ctx = document.querySelector('[data-tm-ctx]');
    state = document.querySelector('[data-tm-state]');
    bar = document.querySelector('[data-tm-bar]');
    context = 0; drafted = 0; accepted = 0; events.length = 0;
    if (reduced && state) state.textContent = 'aus';
  });
  if (reduced) return;
  let last = 0;
  gsap.ticker.add((t) => {
    if (t - last < 0.1) return;
    last = t;
    const now = performance.now();
    while (events.length && now - events[0] > 1000) events.shift();
    const tps = events.length;
    const quote = drafted ? Math.round((accepted / drafted) * 100) : 0;
    if (rate) rate.textContent = String(tps).padStart(3, ' ');
    if (acc) acc.textContent = `${quote} %`;
    if (ctx) ctx.textContent = `${fmt(context)} / ${fmt(CTX_MAX)}`;
    if (bar) bar.style.transform = `scaleX(${Math.min(1, context / 2400)})`;
    const live = now - lastActive < 900;
    if (state) { state.textContent = live ? 'dekodiert' : 'wartet'; state.closest('.hud')?.classList.toggle('is-live', live); }
  });
}

// Globale Bewegung für Design 3.0 „Zustandsautomat“. Läuft einmal vor der ersten Seite.
import { gsap } from 'gsap';
import { setTransition, onScroll, onPage, stopScroll, startScroll, ease, isTouch, prefersReducedMotion } from '../engine';
import { startGraph } from './graph';
import { startReadout } from './readout';
import { startPipelines } from './pipeline';
import { startTheme } from './theme';

// Übergang „schalten“: eine Signallinie zieht quer, dann klappt die Fläche von ihr aus auf.
function transition() {
  setTransition({
    leave: (c) => {
      const line = c.querySelector('.curtain__line');
      const panel = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { clipPath: 'inset(50% 0% 50% 0%)' })
        .fromTo(line, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.32, ease: 'none' })
        .to(panel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42, ease: ease.inOut }, '-=0.04')
        .set(line, { scaleX: 0 });
    },
    enter: (c) => {
      const line = c.querySelector('.curtain__line');
      const panel = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(line, { scaleX: 1, transformOrigin: 'right center' })
        .to(panel, { clipPath: 'inset(50% 0% 50% 0%)', duration: 0.45, ease: ease.inOut })
        .to(line, { scaleX: 0, duration: 0.28, ease: 'none' }, '-=0.05')
        .set(c, { autoAlpha: 0 });
    },
  });
}

// Rahmen weicht beim Runterscrollen aus und kommt beim Hochscrollen zurück.
function frame() {
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    document.documentElement.classList.toggle('scrolled', y > 40);
    document.documentElement.classList.toggle('at-top', y <= 40);
    last = y;
  });
}

// Primäre Schaltflächen: Füllung flutet von der Seite, auf der der Zeiger eintritt (Relais schließt).
function fills() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.finale__fill, .pill-btn__fill');
      if (!fill) return;
      const side = (e: PointerEvent) => { const r = btn.getBoundingClientRect(); return e.clientX - r.left < r.width / 2 ? 'left' : 'right'; };
      const open = (from: string) => {
        btn.classList.add('is-filled');
        gsap.fromTo(fill, { clipPath: from === 'left' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: ease.out, overwrite: true });
      };
      const close = (to: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, { clipPath: to === 'left' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)', duration: 0.35, ease: ease.out, overwrite: true });
      };
      const enter = (e: PointerEvent) => open(side(e));
      const leave = (e: PointerEvent) => close(side(e));
      const focus = () => btn.matches(':focus-visible') && open('left');
      const blur = () => close('right');
      btn.addEventListener('pointerenter', enter); btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus); btn.addEventListener('blur', blur);
      off.push(() => { btn.removeEventListener('pointerenter', enter); btn.removeEventListener('pointerleave', leave); btn.removeEventListener('focus', focus); btn.removeEventListener('blur', blur); });
    });
    return () => off.forEach((f) => f());
  });
}

// Telefon-Menü: Vollbild, Fokus bleibt drin, Escape schließt.
function menu() {
  onPage(() => {
    const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const nav = document.getElementById('menu');
    const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
    if (!openBtn || !nav || !closeBtn) return;
    const items = () => [...nav.querySelectorAll<HTMLElement>('a, button')];
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const f = items(); const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const open = () => {
      nav.hidden = false; openBtn.setAttribute('aria-expanded', 'true'); stopScroll();
      document.addEventListener('keydown', key);
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut });
        gsap.from(nav.querySelectorAll('li'), { yPercent: 60, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: ease.out, delay: 0.15 });
      }
      closeBtn.focus();
    };
    const close = () => {
      nav.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); startScroll();
      document.removeEventListener('keydown', key);
      openBtn.focus();
    };
    const link = () => { nav.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); startScroll(); document.removeEventListener('keydown', key); };
    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    nav.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', link));
    return () => { document.removeEventListener('keydown', key); };
  });
}

// Fokus im Header holt ihn zurück; ein Klick auf einen Graph-Knoten öffnet die zugehörige Station.
function helpers() {
  document.addEventListener('focusin', (e) => {
    if ((e.target as HTMLElement).closest('.frame')) document.documentElement.classList.remove('frame-away');
  });
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest('a');
    const href = a?.getAttribute('href') || '';
    if (!href.startsWith('#station-')) return;
    const row = document.querySelector<HTMLElement>(href);
    row?.querySelector('details')?.setAttribute('open', '');
  }, true);
}

export function setupMotion() {
  startTheme();
  helpers();
  document.documentElement.classList.add('at-top');
  onPage(() => {
    const h = document.documentElement.classList;
    h.toggle('at-top', scrollY <= 40);
    h.toggle('scrolled', scrollY > 40);
    h.remove('frame-away');
  });
  transition();
  frame();
  fills();
  menu();
  startReadout();
  startGraph();
  startPipelines();
}

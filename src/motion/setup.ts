// Globale Bewegung für Design 3.0 „Spekulative Dekodierung“. Läuft einmal vor der ersten Seite.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setTransition, onScroll, onPage, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';
import { decode, prepare, settle } from './decode';
import { startTelemetry } from './telemetry';

// Übergang „Kontext leeren“: Zeilen laufen wie Terminalausgabe von links über den Bildschirm.
function transition() {
  setTransition({
    leave: (c) => {
      const rows = c.querySelectorAll('.curtain__row');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(c.querySelector('.curtain__panel'), { autoAlpha: 1 })
        .fromTo(rows, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.34, ease: ease.out, stagger: 0.035 });
    },
    enter: (c) => {
      const rows = c.querySelectorAll('.curtain__row');
      return gsap.timeline()
        .to(rows, { scaleX: 0, transformOrigin: 'right center', duration: 0.34, ease: ease.inOut, stagger: 0.03 })
        .set(c, { autoAlpha: 0 });
    },
  });
}

// Dekodieren: Intro-Elemente nacheinander, alle anderen einmal beim Hineinscrollen,
// Projektzusammenfassungen zusätzlich bei Hover/Fokus neu.
function decoding() {
  onPage(({ intro }) => {
    const all = [...document.querySelectorAll<HTMLElement>('[data-decode]')];
    if (prefersReducedMotion()) return;
    all.forEach(prepare);
    const off: (() => void)[] = [];
    let at = 0.1;
    all.filter((el) => el.hasAttribute('data-intro')).forEach((el) => {
      const tl = decode(el, el.tagName === 'H1' ? 0.8 : 1.6);
      tl.pause();
      intro.add(() => { tl.play(0); }, at);
      at += Math.min(tl.duration(), 0.9);
    });
    all.filter((el) => !el.hasAttribute('data-intro')).forEach((el) => {
      const regen = el.dataset.decode === 'regen';
      const tl = decode(el, regen ? 2.4 : 1.4);
      tl.pause();
      const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => tl.play(0) });
      off.push(() => { st.kill(); tl.kill(); settle(el); });
      if (regen) {
        const link = el.closest<HTMLElement>('[data-regen]');
        if (!link) return;
        const replay = () => { if (!tl.isActive()) tl.play(0); };
        link.addEventListener('pointerenter', replay);
        link.addEventListener('focus', replay);
        off.push(() => { link.removeEventListener('pointerenter', replay); link.removeEventListener('focus', replay); });
      }
    });
    return () => off.forEach((f) => f());
  });
}

// Verarbeitungskette auf Projektseiten: Tokens erscheinen nacheinander als Entwurf und rasten ein.
function stream() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>('[data-stream]');
    if (!list || prefersReducedMotion()) return;
    const toks = [...list.querySelectorAll<HTMLElement>('.stream__tok')];
    list.classList.add('is-armed');
    const tl = gsap.timeline({ paused: true });
    toks.forEach((t, k) => {
      tl.add(() => t.classList.add('d'), k * 0.16);
      tl.add(() => t.classList.replace('d', 'ok'), k * 0.16 + 0.12);
    });
    const st = ScrollTrigger.create({ trigger: list, start: 'top 80%', once: true, onEnter: () => tl.play(0) });
    return () => { st.kill(); tl.kill(); };
  });
}

function frame() {
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    document.documentElement.classList.toggle('scrolled', y > 40);
    last = y;
  });
}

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
    const shut = () => { nav.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); startScroll(); document.removeEventListener('keydown', key); };
    const open = () => {
      nav.hidden = false; openBtn.setAttribute('aria-expanded', 'true'); stopScroll();
      document.addEventListener('keydown', key);
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: ease.inOut });
        gsap.from(nav.querySelectorAll('li'), { x: -24, autoAlpha: 0, duration: 0.45, stagger: 0.05, ease: ease.out, delay: 0.12 });
      }
      closeBtn.focus();
    };
    const close = () => { shut(); openBtn.focus(); };
    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    nav.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', shut));
    return () => document.removeEventListener('keydown', key);
  });
}

export function setupMotion() {
  transition();
  frame();
  menu();
  decoding();
  stream();
  startTelemetry();
}

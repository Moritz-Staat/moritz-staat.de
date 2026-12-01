// Zustandsanzeige unten links. Jede Sektion meldet sich über data-state an,
// der Hero-Graph meldet seine Knoten selbst. Wechsel „schalten“: alter Wert hoch raus, neuer rein.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, ease } from '../engine';

let el: HTMLElement | null = null;
let shown = '';
let flashT = 0;

export function setReadout(value: string) {
  el ??= document.querySelector<HTMLElement>('[data-readout]');
  if (!el || value === shown) return;
  shown = value;
  const box = el.closest<HTMLElement>('.readout');
  if (box) { box.classList.add('is-flash'); clearTimeout(flashT); flashT = window.setTimeout(() => box.classList.remove('is-flash'), 1800); }
  if (prefersReducedMotion()) { el.textContent = value; return; }
  gsap.killTweensOf(el);
  gsap.timeline()
    .to(el, { yPercent: -100, autoAlpha: 0, duration: 0.14, ease: 'power2.in' })
    .add(() => { el!.textContent = value; })
    .fromTo(el, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.3, ease: ease.out });
}

export function startReadout() {
  onPage(() => {
    el = document.querySelector<HTMLElement>('[data-readout]');
    shown = el?.textContent || '';
    const sections = [...document.querySelectorAll<HTMLElement>('[data-state]')].filter((s) => !s.hasAttribute('data-hero'));
    const triggers = sections.map((s) =>
      ScrollTrigger.create({
        trigger: s,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => { if (self.isActive) setReadout(s.dataset.state!); },
      }),
    );
    // Nach Zurück oder Sprung: Zustand aus der aktuellen Position neu bestimmen.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const active = triggers.findIndex((t) => t.isActive);
      if (active > -1) setReadout(sections[active].dataset.state!);
    }));
    return () => triggers.forEach((t) => t.kill());
  });
}

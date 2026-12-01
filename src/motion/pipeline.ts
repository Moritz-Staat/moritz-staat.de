// Kleine Workflows „ausführen“: Knoten schalten der Reihe nach, ein Impuls läuft über die Drähte.
// Auslöser: einmal beim Hineinscrollen, danach bei Hover/Fokus auf den Projektlink.
// Auf Projektseiten (data-case-run) treibt der Scroll die Ausführung.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, isMobile } from '../engine';

function runTimeline(list: HTMLElement) {
  const steps = [...list.querySelectorAll<HTMLElement>('.pipe__step')];
  const pulses = [...list.querySelectorAll<HTMLElement>('.pipe__pulse')];
  const vertical = getComputedStyle(list).flexDirection === 'column';
  const tl = gsap.timeline({ paused: true });
  steps.forEach((s, i) => {
    tl.add(() => { s.classList.add('is-on'); s.classList.remove('is-done'); steps[i - 1]?.classList.replace('is-on', 'is-done'); }, i * 0.22);
    const p = pulses[i];
    if (p) {
      tl.fromTo(p, vertical ? { yPercent: -100, xPercent: 0 } : { xPercent: -100, yPercent: 0 },
        { ...(vertical ? { yPercent: 100 } : { xPercent: 100 }), duration: 0.22, ease: 'none' }, i * 0.22 + 0.05);
    }
  });
  return { tl, reset: () => steps.forEach((s) => s.classList.remove('is-on', 'is-done')) };
}

export function startPipelines() {
  onPage(() => {
    const reduced = prefersReducedMotion();
    const off: (() => void)[] = [];

    // Projektseite: Scroll treibt die Ausführung (sticky Bühne)
    const run = document.querySelector<HTMLElement>('[data-case-run]');
    if (run) {
      const list = run.querySelector<HTMLElement>('[data-pipeline]')!;
      const steps = [...list.querySelectorAll<HTMLElement>('.pipe__step')];
      const now = run.querySelector<HTMLElement>('[data-now]');
      const nowIdx = run.querySelector<HTMLElement>('[data-now-idx]');
      const nowLabel = run.querySelector<HTMLElement>('[data-now-label]');
      const nowNote = run.querySelector<HTMLElement>('[data-now-note]');
      let shown = 1;
      if (reduced) steps.forEach((s, i) => s.classList.add(i === steps.length - 1 ? 'is-on' : 'is-done'));
      else {
        const st = ScrollTrigger.create({
          trigger: run, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
          onUpdate: (self) => {
            const n = Math.min(steps.length, Math.floor(self.progress * (steps.length + 0.4) + 0.6));
            steps.forEach((s, i) => { s.classList.toggle('is-on', i === n - 1); s.classList.toggle('is-done', i < n - 1); });
            if (now && n >= 1 && n !== shown) {
              shown = n;
              const step = steps[n - 1];
              const label = step.querySelector('.pipe__node')?.textContent || '';
              const note = step.querySelector('.pipe__note')?.textContent || '';
              gsap.timeline()
                .to(now, { yPercent: -18, autoAlpha: 0, duration: 0.12, ease: 'power2.in' })
                .add(() => { nowIdx!.textContent = `schritt ${n} von ${steps.length}`; nowLabel!.textContent = label; nowNote!.textContent = note; })
                .fromTo(now, { yPercent: 18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: 'expo.out' });
            }
            list.style.setProperty('--progress', String(self.progress));
          },
        });
        off.push(() => st.kill());
      }
    }

    // Startseite: jede Zeile einmal beim Hineinscrollen, dann auf Hover/Fokus erneut
    document.querySelectorAll<HTMLElement>('.wf').forEach((row) => {
      const list = row.querySelector<HTMLElement>('[data-pipeline]');
      const link = row.querySelector<HTMLElement>('[data-run]');
      if (!list || !link) return;
      if (reduced) { const all = [...list.querySelectorAll('.pipe__step')]; all.forEach((s, i) => s.classList.add(i === all.length - 1 ? 'is-on' : 'is-done')); return; }
      const { tl, reset } = runTimeline(list);
      const st = ScrollTrigger.create({ trigger: row, start: isMobile() ? 'top 70%' : 'top 75%', once: true, onEnter: () => tl.restart() });
      const replay = () => { if (tl.isActive()) return; reset(); tl.restart(); };
      link.addEventListener('pointerenter', replay);
      link.addEventListener('focus', replay);
      off.push(() => { st.kill(); tl.kill(); link.removeEventListener('pointerenter', replay); link.removeEventListener('focus', replay); });
    });
    return () => off.forEach((f) => f());
  });
}

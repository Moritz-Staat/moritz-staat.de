// Signature: der Zustandsgraph im Hero. Eine Variable (Scroll-Fortschritt) steuert
// Token, beleuchtete Strecke, geschaltete Knoten, Ereignisse und die Zustandsanzeige.
// Ruhezustand: Datenpakete laufen über die geschalteten Kanten, die Meldeleuchte am Token pulsiert.
// Desktop: der Hero ist eine sticky Bühne. Telefon: der hohe Graph steht im Fluss und schaltet beim Durchscrollen.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

const narrow = () => matchMedia('(max-width: 900px)').matches;
import { setReadout } from './readout';

type Node = { el: SVGElement; at: number; half: number; label: string };
type Graph = {
  route: SVGPathElement;
  lit: SVGPathElement;
  token: SVGCircleElement;
  beacon: SVGCircleElement;
  packets: SVGCircleElement[];
  nodes: Node[];
  events: { el: SVGGElement; at: number }[];
  total: number;
};

function measure(svg: SVGSVGElement): Graph | null {
  const route = svg.querySelector<SVGPathElement>('[data-route]');
  const lit = svg.querySelector<SVGPathElement>('[data-route-lit]');
  const token = svg.querySelector<SVGCircleElement>('[data-token]');
  const beacon = svg.querySelector<SVGCircleElement>('[data-beacon]');
  if (!route || !lit || !token || !beacon) return null;
  const total = route.getTotalLength();
  const samples: { l: number; x: number; y: number }[] = [];
  for (let l = 0; l <= total; l += 3) { const p = route.getPointAtLength(l); samples.push({ l, x: p.x, y: p.y }); }
  const near = (x: number, y: number) => samples.reduce((b, s) => ((s.x - x) ** 2 + (s.y - y) ** 2 < (b.x - x) ** 2 + (b.y - y) ** 2 ? s : b)).l;
  const nodes: Node[] = [...svg.querySelectorAll<SVGElement>('[data-node]')].map((el) => {
    const r = el.querySelector('rect')!;
    const x = +r.getAttribute('x')! + +r.getAttribute('width')! / 2;
    const y = +r.getAttribute('y')! + +r.getAttribute('height')! / 2;
    return { el, at: near(x, y), half: +(el.dataset.half || 0), label: el.dataset.nodeLabel || 'nächster_zustand' };
  });
  const events = [...svg.querySelectorAll<SVGGElement>('[data-edge]')].map((el) => {
    const i = +el.dataset.edge!;
    return { el, at: (nodes[i - 1].at + nodes[i - 1].half + nodes[i].at - nodes[i].half) / 2 };
  });
  lit.style.strokeDasharray = `${total} ${total}`;
  return { route, lit, token, beacon, packets: [...svg.querySelectorAll<SVGCircleElement>('[data-packets] circle')], nodes, events, total };
}

const slug = (s: string) => s.toLowerCase().replace(/[.&]/g, '').replace(/\s+/g, '_');

function apply(g: Graph, p: number) {
  const len = gsap.utils.clamp(0, g.total, p * g.total);
  g.lit.style.strokeDashoffset = String(g.total - len);
  const pt = g.route.getPointAtLength(len);
  let current = g.nodes[0];
  let inside = false;
  for (const n of g.nodes) {
    const on = len >= n.at - n.half;
    n.el.classList.toggle('is-on', on);
    if (on) current = n;
    if (Math.abs(len - n.at) < n.half) inside = true;
  }
  g.nodes.forEach((n) => n.el.classList.toggle('is-current', n === current));
  for (const e of g.events) e.el.classList.toggle('is-on', len >= e.at);
  // Im Knoten verschwindet das Token: der Zustand selbst leuchtet, die Schrift bleibt frei.
  for (const c of [g.token, g.beacon]) { c.setAttribute('cx', String(pt.x)); c.setAttribute('cy', String(pt.y)); }
  g.token.classList.toggle('is-hidden', inside);
  g.beacon.classList.toggle('is-hidden', inside);
  return { len, label: slug(current.label) };
}

export function startGraph() {
  onPage(() => {
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    if (!hero) return;
    const svg = [...document.querySelectorAll<SVGSVGElement>('[data-graph-svg]')].find((s) => s.getBoundingClientRect().width > 0);
    if (!svg) return;
    const g = measure(svg);
    if (!g) return;

    if (prefersReducedMotion()) {
      apply(g, 1);
      g.packets.forEach((c) => c.setAttribute('opacity', '0'));
      g.beacon.setAttribute('opacity', '0');
      return;
    }

    // Erster Frame: Start ist geschaltet, die erste Kante bereits angezogen.
    const START = narrow() ? 0.02 : 0.055;
    const state = { len: 0, active: true };
    const set = (p: number) => {
      const r = apply(g, p);
      state.len = r.len;
      if (state.active) setReadout(r.label);
    };
    set(START);

    const mobile = narrow();
    const st = ScrollTrigger.create({
      trigger: mobile ? svg : hero,
      start: mobile ? 'top 70%' : 'top top',
      end: mobile ? 'bottom 70%' : 'bottom bottom',
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => set(START + (1 - START) * self.progress),
    });
    // Die Anzeige gehört dem Graphen, solange der Hero den Bildschirm hält.
    const own = ScrollTrigger.create({
      trigger: hero, start: 'top top', end: 'bottom 55%',
      onToggle: (self) => { state.active = self.isActive; if (self.isActive) set(START + (1 - START) * st.progress); },
    });

    let visible = true;
    const vis = ScrollTrigger.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; } });
    const lite = narrow();
    const tick = (t: number) => {
      if (!visible) return;
      if (lite) { g.packets.forEach((c) => c.setAttribute('opacity', '0')); }
      const span = state.len;
      if (!lite) g.packets.forEach((c, i) => {
        if (span < 60) { c.setAttribute('opacity', '0'); return; }
        const d = (t * 110 + (i * span) / g.packets.length) % span;
        const pt = g.route.getPointAtLength(d);
        c.setAttribute('cx', String(pt.x));
        c.setAttribute('cy', String(pt.y));
        c.setAttribute('opacity', String(Math.min(1, d / 40, (span - d) / 40)));
      });
      const ph = (t % 1.6) / 1.6;
      g.beacon.setAttribute('r', String(9 + ph * 22));
      g.beacon.setAttribute('opacity', String((1 - ph) * 0.9));
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); own.kill(); vis.kill(); };
  });
}

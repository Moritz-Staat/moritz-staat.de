// Signature: spekulative Dekodierung als Visualisierung.
// Der Text steht vollständig im HTML. prepare() zerlegt ihn in Tokens (Wörter, lange Wörter in Teilstücke),
// decode() spielt ab: zwei Entwurfstokens laufen voraus (schmal, blass), werden geprüft,
// angenommene rasten ein, abgelehnte blitzen rot und werden neu erzeugt.
// Nur transform, opacity und color: keine Layoutverschiebung.
import { gsap } from 'gsap';
import { stats } from './telemetry';

const STEP = 0.062; // Sekunden je Prüfschritt

// Ganze Wörter als Tokens: Screenreader und Suchmaschinen lesen den Text unzerstückelt.
const chunks = (word: string): string[] => [word];

export function prepare(el: HTMLElement) {
  if (el.dataset.prepared) return;
  el.dataset.prepared = '1';
  const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
  el.textContent = '';
  const words = text.split(' ');
  words.forEach((w, wi) => {
    const word = document.createElement('span');
    word.className = 'w';
    for (const c of chunks(w)) {
      const t = document.createElement('span');
      t.className = 'tk';
      t.textContent = c;
      t.dataset.w = c;
      word.appendChild(t);
    }
    el.appendChild(word);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  el.classList.add('is-ready', 'is-decoding');
}

// Deterministischer Zufall je Element: dieselbe Seite dekodiert immer gleich.
function rng(seed: number) {
  let s = seed || 1;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

export function decode(el: HTMLElement, speed = 1) {
  prepare(el);
  const tks = [...el.querySelectorAll<HTMLElement>('.tk')];
  const rand = rng((el.textContent || '').length * 31 + tks.length);
  const step = STEP / speed;
  const tl = gsap.timeline({ onComplete: () => el.classList.remove('is-decoding') });
  tl.add(() => {
    el.classList.add('is-decoding');
    tks.forEach((t) => t.classList.remove('d', 'ok', 'x'));
  }, 0);
  let i = 0;
  let t = 0.02;
  while (i < tks.length) {
    const a = tks[i];
    const b = tks[i + 1];
    const reject = !!b && rand() < 0.2;
    tl.add(() => { a.classList.add('d'); b?.classList.add('d'); stats.draft(b ? 2 : 1); }, t);
    tl.add(() => {
      a.classList.replace('d', 'ok');
      stats.accept(1);
      if (b) {
        if (reject) { b.classList.replace('d', 'x'); stats.reject(1); }
        else { b.classList.replace('d', 'ok'); stats.accept(1); }
      }
    }, t + step * 0.7);
    if (reject) {
      // Abgelehnt wird ein anderer Entwurf: kurz steht ein falsches Wort da, dann prüft das große Modell neu.
      const real = b.textContent || '';
      const pool = tks.map((x) => x.textContent || '').filter((w) => w !== real && w.length > 2);
      const wrong = pool.length ? pool[Math.floor(rand() * pool.length)] : real;
      tl.add(() => { b.textContent = wrong; }, t);
      tl.add(() => { b.classList.remove('x'); b.textContent = real; }, t + step * 1.25);
      i += 1;
    } else {
      i += 2;
    }
    t += step;
  }
  return tl;
}

/** Sofort fertig (reduzierte Bewegung, Rücksprung). */
export function settle(el: HTMLElement) {
  if (!el.dataset.prepared) return;
  el.querySelectorAll<HTMLElement>('.tk').forEach((t) => { if (t.dataset.w) t.textContent = t.dataset.w; });
  el.querySelectorAll('.tk').forEach((t) => { t.classList.remove('d', 'x'); t.classList.add('ok'); });
  el.classList.remove('is-decoding');
}

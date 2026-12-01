# moritz-staat.de · Design 3.0

Astro 7, GSAP, Lenis. Statisch, ausgeliefert über Vercel (`vercel.json`).

```bash
npm install
npm run dev      # lokale Entwicklung
npm run build    # Production-Build nach dist/
npm run preview  # Build lokal ansehen
```

- Alle Texte: `src/data/site.ts`
- Rechtstexte: `src/components/LegalText.astro`
- Motion-Engine: `src/engine/` (aus dem /awwwards-Skill), seitenspezifische Bewegung in `src/motion/`
- Design-Entscheidungen: `DESIGN.md`
- Lebenslauf-PDF: `tools/build_cv.py`, Ausgabe nach `public/`

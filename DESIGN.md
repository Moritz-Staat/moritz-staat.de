# DESIGN.md · Design 3.0 „Spekulative Dekodierung“

## Brief

- **Person:** Moritz Staat, Wirtschaftswissenschaftler aus Dortmund, baut Automatisierung und betreibt große Sprachmodelle lokal.
- **Publikum:** Recruiter, berufliches Netzwerk, Gründerszene. Wer ist das, was kann er, wie erreiche ich ihn: in drei Sekunden.
- **Inhalte:** echt, aus der bisherigen Seite (`src/data/site.ts`).

## Konzepte (Phase 1)

| | Idee | Anker | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. Name | Zustandsautomat: „Staat“ = *state* | Name, n8n, Relais | Token läuft über den Zustandsgraphen | 4 / 5 / 4 / 1 |
| B. Material | **Spekulative Dekodierung:** Die Seite schreibt sich beim Lesen wie Moritz' MTP-Setup: ein Entwurf läuft voraus, das große Modell prüft, Angenommenes rastet ein | eigene Benchmarks: Multi-Token-Prediction mit Entwurfstiefe 2 auf 16 GB VRAM | Überschriften entstehen Token für Token, Entwürfe blass und schmal, geprüfte breit und hell | 5 / 4 / 4 / 2 |
| C. Ort | Strukturwandel Dortmund | Dortmund | Licht über den Scroll | 3 / 3 / 4 / 3 |

Moritz wollte A und B fertig sehen. Dieser Branch ist **B**. A liegt auf `design-3.0-zustandsautomat`.

## Concept Card

```
Idea:        Die Seite wird beim Lesen erzeugt, wie bei Moritz' lokaler Inferenz: Entwurf voraus, Prüfung, Annahme.
Metaphor:    spekulative Dekodierung (Multi-Token-Prediction, draft n=2), Inferenz-Telemetrie.
Signature:   Texte dekodieren: zwei Entwurfstokens laufen schmal und blass voraus, werden geprüft und rasten
             in voller Breite ein. Abgelehnte Entwürfe blitzen rot auf und werden neu erzeugt.
             Eine Telemetrieleiste misst die Animation selbst: Tokens/s, Annahmequote, Kontext.
Emotion:     Maschinenraum bei Nacht: konzentriert, schnell, präzise.
Motion verb: verifizieren. Erst schmal und blass, dann einrasten (Breitenachse 75 → 100, Gewicht 300 → 680).
Screenshot:  der Name in riesiger Mona Sans, darunter der halb dekodierte Antwortsatz mit zwei blassen Entwurfstokens.
```

**Ehrlichkeit:** Es läuft kein Modell. Der Text steht vollständig im HTML, die Dekodierung ist eine Visualisierung. Die Telemetrie misst die Animation, nicht ein Modell, und ist als Simulation beschriftet.

## Art Direction

| Rolle | Wert | Einsatz |
|---|---|---|
| ground | `#0E0F11` | Fläche („VRAM“) |
| ink | `#ECE8DF` | Text (15,7:1) |
| muted | `#9D9A92` | Sekundärtext (6,8:1) |
| draft | `#5C5A55` | nur Entwurfstokens im Flug, nie Ruhetext |
| line | `rgb(236 232 223 / 0.14)` | Haarlinien |
| verified | `#FFC247` | Bernstein: Annahme, Fokus, Caret. Text darauf in ground (11,9:1) |
| reject | `#FF5A4E` | nur abgelehnte Entwürfe |

**Typo:** Mona Sans (variabel: Breite 75–125, Gewicht 200–900) für alles Sichtbare; die Breitenachse ist das Werkzeug der Signature. JetBrains Mono für Prompt, Telemetrie und Messwerte.

**Raster:** 12 Spalten, Texte an Spalte 1, 4 und 8. **Form:** keine Rundungen außer dem Caret. **Bewegung:** `expo.out`, Tokens im 60-ms-Takt, Seitenwechsel als „Kontext leeren“: Zeilen laufen wie Terminalausgabe über den Bildschirm.

## Komposition

```
HERO (Poster)               Prompt „> Wer ist Moritz Staat?“, Name riesig (dekodiert),
                            Antwortsatz in t-l, Telemetrieleiste unten
KONTEXT (asym. Paar)        Porträt mit Kontextfenster-Rahmen, drei Absätze, die beim Scrollen dekodieren
LÄUFE (Daten-Tabelle)       Stationen als Benchmark-Läufe: Lauf, Zeitraum, Rolle, Ort, Status, aufklappbar
PROJEKTE (Index-Liste)      Titel groß, Zusammenfassung wird bei Hover/Fokus neu dekodiert
SYSTEMPROMPT (Statement)    Themen als ein langer Satz „Du arbeitest an …“, darunter Details
VERLAUF (Liste)             Notizen als Chatverlauf mit Datum
EOS (Finale)                „<eos>“, E-Mail als Eingabezeile mit blinkendem Caret
```

## Genericness-Test

- Dunkel mit einer Akzentfarbe ist ein KI-Standard. Hier trägt das Konzept es: Inferenz läuft im Dunkeln, Bernstein ist die Farbe der Telemetrie, nicht Neon-Grün. Rot erscheint nur für abgelehnte Entwürfe.
- Text-Scramble ist ein bekannter Effekt. Hier ist es kein Zufallszeichen-Salat, sondern ein echtes Verfahren: Entwurf, Prüfung, Annahme, mit sichtbarer Annahmequote.

## Ruhezustand (bewusst leise)

Der Caret blinkt, wo das Modell auf Eingabe wartet (Hero, Finale). Die Telemetrie fällt auf „wartet“, sobald nichts dekodiert, und der Punkt hört auf zu blinken. Mehr bewegt sich im Ruhezustand nicht: Die Seite ist ein wartendes Modell, keine Animation in Dauerschleife. Unter reduzierter Bewegung steht aller Text sofort fertig da.

## Entscheidungen aus den Reviews

- **Tokens sind ganze Wörter**, keine Teilwörter: Screenreader und Suchmaschinen lasen sonst „Wir tscha ftsw issens …“.
- **Name und Projekttitel dekodieren nicht**, nur Antwort- und Lead-Sätze: Der Name ist ab dem ersten Bild da (LCP), nach Seitenwechseln kommt die Seite nie halb leer an.
- **Abgelehnte Entwürfe zeigen ein anderes Wort**, das das große Modell verwirft, wie bei echter spekulativer Dekodierung.
- **Mona Sans** meldet der Impeccable-Detektor als häufig genutzte Schrift. Sie bleibt, weil ihre Breitenachse die Signature trägt (Entwurf schmal, geprüft breit).
- **Überschriften im Klartext** (Stationen, Projekte, Notizen), die Metapher steht als Mono-Kürzel in der Lead-Zeile.

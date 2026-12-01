# DESIGN.md · Design 3.0 „Zustandsautomat“

## Brief

- **Person:** Moritz Staat, Wirtschaftswissenschaftler aus Dortmund, baut Automatisierung und lokale KI.
- **Publikum:** Recruiter, berufliches Netzwerk, Gründerszene. Sie müssen in drei Sekunden wissen, wer das ist und wohin sie klicken.
- **Aufgabe der Seite:** Profil zeigen, Projekte mit Substanz belegen, Kontakt auslösen.
- **Sprache:** Deutsch. **Inhalte:** echt, aus der bisherigen Seite (`src/data/site.ts`).

## Konzepte (Phase 1)

| | Idee | Anker | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. Name | „Staat“ heißt auf Englisch *state*: Die Laufbahn ist ein Zustandsautomat, jede Station ein Zustand, jeder Wechsel ein benanntes Ereignis | Name, n8n-Workflows, Zustand-Stores in mycycle, Relais am InnoTrans-Kiosk | Ein Token läuft beim Scrollen über den Zustandsgraphen, Knoten schalten | 4 / 5 / 4 / 1 |
| B. Material | Spekulative Dekodierung: Die Seite schreibt sich wie Moritz' MTP-Setup selbst | eigene Benchmarks auf 16 GB VRAM | Entwurfstokens werden geprüft und rasten ein | 5 / 4 / 4 / 2 |
| C. Ort | Strukturwandel Dortmund: vom Hochofen zum Server | Dortmund, klassische Branchen | Licht wandelt sich über den Scroll | 3 / 3 / 4 / 3 |

Moritz wollte A und B fertig sehen. Dieser Branch ist **A**. B liegt auf `design-3.0-dekodierung`.

## Concept Card

```
Idea:        Moritz' Laufbahn als Zustandsautomat: jede Station ein Zustand, jeder Wechsel ein Ereignis.
Metaphor:    Zustandsdiagramm und Workflow-Editor (n8n), Relais-Schaltlogik im Schaltschrank.
Signature:   Hero-Graph: Ein Token läuft beim Scrollen von „Abitur“ bis „Nächster Zustand“,
             Kanten leuchten auf, Knoten schalten ein. Datenpakete laufen danach weiter über die aktiven Kanten.
Emotion:     präzise, technisch, mit einem Augenzwinkern über den Namen.
Motion verb: schalten. Linien laufen gleichmäßig, Zustände rasten hart ein (kurz, kein Wackeln).
Screenshot:  riesiger Name über dem Graphen, ein orange geschalteter Knoten, Ereignisname an der Kante.
```

Der Graph ist zugleich Inhalt (Stationen in Reihenfolge), Navigation (letzter Knoten führt zum Kontakt) und Zustandsanzeige (unten links).

## Art Direction

**Palette** (Dezember 2026 überarbeitet: Papierweiß und Tinte, Signal im Tannengrün aus dem Porträt). Zwei Farbschemata, Standard folgt dem System, Wahl über den Schalter „Dunkel“ in `localStorage.theme`.

| Rolle | Token | Hell | Dunkel | Einsatz |
|---|---|---|---|---|
| ground | `--c-bg` | `#F3F2EE` | `#0E1211` | Fläche |
| paper | `--c-paper` | `#FBFAF7` | `#161C1A` | inaktive Knoten, Projektband, Zeilen im Hover |
| ink | `--c-fg` | `#111413` | `#E8EBE7` | Text, Linien (16,5:1 / 15,7:1) |
| muted | `--c-muted` | `#545B56` | `#9AA39E` | Sekundärtext (6,2:1 / 7,3:1) |
| line | `--c-line` | ink 16 % | ink 16 % | Haarlinien, inaktive Kanten |
| signal | `--c-accent` | `#2B6A52` | `#8CCBB0` | nur „aktiver Zustand“: Token, geschaltete Knoten, Fokus (5,7:1 / 10,1:1) |
| auf Signal | `--c-on-accent` | `#FFFFFF` | `#0E1211` | Text auf Signal. Nie ink: ink auf Grün hat nur 2,9:1 |
| umgeschaltet | `--c-inv-*` | Tinte-Fläche, Signal `#8CCBB0` | helle Fläche `#DCE1DD`, Signal `#2B6A52` | Menü und Abschluss: der Gegenzustand der Seite |

Feste Farbwerte im CSS sind verboten, alles läuft über Tokens, sonst bricht der Dunkelmodus.

**Typo:** Supreme (Fontshare) für Display und Text, 400/500/700/800. Martian Mono (Google, Breitenachse) nur für Ereignisnamen und Zustandsanzeigen, also Dinge, die im echten Automaten Code wären. Display-Tracking −0.045em, Zeilenabstand 0.86.

**Raster:** 12 Spalten, Gutter fluid. Texte hängen an drei Linien: Spalte 1, 5 und 9.

**Form:** eine Regel: Zustände (Knoten, Buttons) sind Pillen, alles andere ist eckig.

**Bewegung:** ein Easing (`expo.out`), Linien `none` (gleichmäßig wie ein Signal), Schalten 0,35 s. Übergang zwischen Seiten: Eine Signallinie zieht quer über den Bildschirm, dann klappt die Fläche von der Linie aus auf.

## Komposition

```
HERO (sticky, 190svh)       Name riesig oben links, Einleitung rechts darunter,
                            Graph über die volle Breite unten. Token läuft mit dem Scroll.
ÜBER MICH (asym. Paar)      Porträt 4 Spalten, Text 6 Spalten ab Linie 5
STATIONEN (Index-Liste)     Übergangstabelle: Ereignis | Zustand | Organisation | Zeitraum, aufklappbar
PROJEKTE (gestapelt)        Je Projekt ein Workflow: Titel groß, echte Verarbeitungskette als Mini-Pipeline,
                            die bei Hover oder im Blick einmal „ausgeführt“ wird
DAUERZUSTÄNDE (2×2 frei)    Themen mit Selbstschleife (Zustand, der sich selbst wieder auslöst)
LOG (Liste)                 Notizen mit Zeitstempel
KONTAKT (Finale, ink)       „Nächster Zustand?“, E-Mail riesig, Links, Rechtliches klein
```

Projektseiten: Titel, Meta, Pipeline als zweite Signature (Token läuft beim Scrollen durch die Kette), Zahlen, Kontext, Idee, Umsetzung, Ergebnis, Übergang zum nächsten Projekt. 404: „Unbekannter Zustand“, ein Knoten ohne eingehende Kante.

## Genericness-Test

- Name in riesiger Grotesk über einem Diagramm: Ein generisches Modell hätte ein Raster aus Karten gebaut. Hier ist das Diagramm der Inhalt.
- Mono für jedes kleine Label wäre Template-Chrome: Mono nur dort, wo es im Automaten Code wäre (Ereignisse, Zustandsname).
- Tannengrün auf Papier statt Neongrün auf Schwarz: Das Grün ist gedeckt, kommt aus dem Porträt und markiert nur den aktiven Zustand.

## Ruhezustand

Datenpakete laufen langsam über die bereits geschalteten Kanten, solange der Graph sichtbar ist. Unter reduzierter Bewegung ist der Graph vollständig geschaltet und steht still.

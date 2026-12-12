# 2-Player Platformer

Browser-Spiel fuer 2 Spieler auf einer Tastatur. Ziel: die Fahne oben in der Mitte erreichen. Gegner koennen sich gegenseitig hinunter schubsen oder mit dem Bogen abschiessen.

## Start & Ziel

- Spieler 1 startet in der **linken Ecke**, Spieler 2 in der **rechten Ecke**
- Die Fahne (Ziel) ist immer **oben in der Mitte**

## Steuerung

| Spieler | Links | Rechts | Springen | Schiessen |
|---|---|---|---|---|
| Spieler 1 (gruener Held, links) | A | S | D | F |
| Spieler 2 (Ruestung, rechts) | J | K | L | M |

Neustart / neues Level: R

## Power-ups

- **Sonne:** so gross wie ein Spieler (24x36). Wer sie beruehrt, springt 5 Sekunden lang **1,5x so hoch**
- **Kanone:** Wer das Power-up einsammelt, erhaelt 3 Kanonenkugeln. Mit der Schuss-Taste (F bzw. M) kann der andere Spieler abgeschossen werden; der Treffer stoesst ihn stark zurueck und nach oben

## Grafik-Dateien (eigenstaendig gezeichnet)

- sprites/player1.svg - Spieler 1: gruener Held mit Zipfelmuetze
- sprites/player2.svg - Spieler 2: orange Power-Ruestung (Bounty-Hunter-Stil) mit Helm, Visier und Armkanone
- background/volcano.svg - Hintergrundbild: eigene Vulkan-Welt (lila-roter Himmel, Berge, Glut)
- background/castle.svg - alternatives Hintergrundbild: eigenes Schloss-Motiv

## Zufaellig generierte Level

Bei jedem Spielstart und bei jedem Druck auf **R** wird das Level neu generiert:
- Plattformen sind dunkle Felsbloecke mit gluehendem Lava-Spiegel und Lava-Rinnsalen
- Plattformen werden zufaellig angeordnet und ueberlappen sich nie (Mindestabstand 10px)
- Unter Plattformen ist immer genug Platz zum Durchlaufen (mind. 40px)
- Eine Kette springbarer Plattformen garantiert, dass die Fahne immer erreichbar ist
- Sonne und Kanone sitzen auf zufaelligen Plattformen
- Plattformen haben zufaellige Looks: Holz, dunkles **Vulkangestein** mit Rissen oder **gluehende Lava**

## Spielen

Das Spiel laeuft als statische Webseite (GitHub Pages): index.html im Haupt-Branch.

# 2-Player Platformer

Browser-Spiel fuer 2 Spieler auf einer Tastatur. Ziel: die Fahne oben rechts erreichen. Gegner koennen sich gegenseitig hinunter schubsen.

## Steuerung

| Spieler | Links | Rechts | Springen |
|---|---|---|---|
| Spieler 1 (gruener Held) | A | S | D |
| Spieler 2 (Marine) | J | K | L |

Neustart / neues Level: R

## Sprites

Die Spielfiguren sind eigene Pixel-Sprites (originale Pixel-Art, von Hand gezeichnet):
- sprites/player1.svg - Spieler 1: gruener Held mit Zipfelmuetze
- sprites/player2.svg - Spieler 2: gepanzerter Marine mit Helm und Visier

## Zufaellig generierte Level

Bei jedem Spielstart und bei jedem Druck auf **R** wird das Level neu generiert:
- Plattformen werden zufaellig angeordnet und ueberlappen sich nie (Mindestabstand 10px)
- Unter Plattformen ist immer genug Platz zum Durchlaufen (mind. 40px; Spielerhoehe 36px), sofern sie sich seitlich ueberlappen
- Eine Kette springbarer Plattformen garantiert, dass die Fahne immer erreichbar ist
- Die Sonne (2x Speed fuer 5 Sekunden) sitzt auf einer zufaelligen Plattform

## Power-up: Sonne

Wer die Sonne beruehrt, ist **5 Sekunden lang 2x so schnell** (goldener Rahmen + 2x-Anzeige).

## Spielen

Das Spiel laeuft als statische Webseite (GitHub Pages): index.html im Haupt-Branch.

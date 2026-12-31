# Mikrofon als mikroelektromechanisches System (MEMS)

[English](README.md) | **Deutsch**

Studienprojekt, Technische Hochschule Deggendorf, Deutschland  
Fallstudie: Mechatronische Systemsimulation, Oktober 2024 bis Januar 2025  
Teamprojekt

MEMS-Mikrofone sind sehr kleine Mikrofone auf einem Chip. Man findet sie in Handys, Kopfhörern und Hörgeräten. In diesem Projekt wurde untersucht, welche Art für welche Anwendung passt. Dafür hat ein Team von sechs Studenten kapazitive und piezoelektrische Mikrofone verglichen: Empfindlichkeit, Rauschen, Robustheit und Stromverbrauch. Das Team hat auch untersucht, wie man sie verbessern kann.

| | Kapazitiv | Piezoelektrisch |
|---|---|---|
| So funktioniert es | Der Schall bewegt eine dünne Membran und ändert die Kapazität | Der Schall verbiegt ein Material, und es entsteht eine Spannung |
| Vorteile | Empfindlich, wenig Rauschen, bewährte Technik | Robust, gut für Geräte mit Batterie |
| Nachteile | Empfindlich gegen Staub und Feuchtigkeit, braucht zusätzliche Spannung | Schwächeres Signal, mehr eigenes Rauschen |

## Ergebnis

- Kapazitive Mikrofone sind empfindlich und rauschen wenig. Sie passen gut für Handys und Kopfhörer.
- Piezoelektrische Mikrofone sind robuster. Sie passen gut für Medizin und Luftfahrt.
- Neue Materialien wie Graphen und Siliziumkarbid und bessere Gehäuse können die Mikrofone noch besser machen.

## Simulation

Das Modell wurde in MATLAB erstellt. Es zeigt, wie sich ein sehr kleiner Balken durch Schall bewegt.

Die Animation zeigt die berechnete Bewegung von einem Balken aus Silizium bei einem Ton mit 1 kHz und 160 dB. Der Balken ist 100 µm lang und 1 µm dick. Der Schalldruck bewegt den Balken (orange) nach oben und unten. Seine Spitze zeichnet die Schallwelle (blau) und bewegt sich maximal etwa 2,7 µm. Die Bewegung ist größer gezeichnet als in Wirklichkeit.

![Animation: Ein kleiner Balken bewegt sich und seine Spitze zeichnet die Schallwelle](images/beam-labelled-de.gif)

Die zwei Diagramme zeigen die gleiche Berechnung genauer.

| Bewegung über die Länge vom Balken | Bewegung der Spitze in einer Schallwelle |
|---|---|
| ![Diagramm: Die Bewegung ist am freien Ende am größten, etwa 2,7 µm](images/graph-beam-de.png) | ![Diagramm: Die Spitze bewegt sich in einer Millisekunde zwischen +2,7 und −2,7 µm](images/graph-tip-de.png) |

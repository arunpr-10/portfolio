# Mikrofon als mikroelektromechanisches System (MEMS)

[English](README.md) | **Deutsch**

Studienprojekt, Technische Hochschule Deggendorf, Deutschland  
Fallstudie: Mechatronische Systemsimulation, Oktober 2024 bis Januar 2025  
Teamprojekt

MEMS-Mikrofone sind sehr kleine Mikrofone auf einem Chip. Man findet sie in Handys, Kopfhörern und Hörgeräten. Wir haben in einem Team von sechs Studenten die zwei wichtigsten Arten verglichen. Wir haben auch untersucht, wie man sie verbessern kann.

| | Kapazitiv | Piezoelektrisch |
|---|---|---|
| So funktioniert es | Der Schall bewegt eine dünne Membran und ändert die Kapazität | Der Schall verbiegt ein Material, und es entsteht eine Spannung |
| Vorteile | Empfindlich, wenig Rauschen, bewährte Technik | Robust, gut für Geräte mit Batterie |
| Nachteile | Empfindlich gegen Staub und Feuchtigkeit, braucht zusätzliche Spannung | Schwächeres Signal, mehr eigenes Rauschen |

## Simulation

Mit MATLAB haben wir ein Modell erstellt. Es zeigt, wie sich ein sehr kleiner Balken durch Schall bewegt.

Die Animation zeigt die berechnete Bewegung von einem Balken aus Silizium bei einem Ton mit 1 kHz und 160 dB. Der Balken ist 100 µm lang und 1 µm dick.

![Animation: Ein kleiner Balken bewegt sich durch eine Schallwelle](images/beam-bending.gif)

# Schwingungsanalyse von einem Verdichterrotor

[English](README.md) | **Deutsch**

Bachelorarbeit, CSIR-National Aerospace Laboratories, Abteilung für Antriebe, Bengaluru, Indien  
Oktober 2021 bis Juni 2022

In diesem Projekt wurde der Rotor von einem Axialverdichter untersucht. Das ist ein wichtiger Teil von einem Flugzeugtriebwerk. Die Frage war: Wie ändern sich die Schwingungen, wenn die Schaufeln nicht ganz genau gefertigt sind? Ich habe in einem Team von Studenten gearbeitet.

**Programme:** CATIA V5, ANSYS Mechanical

## Modellierung

Der Rotor und verschiedene Schaufeln wurden in CATIA V5 modelliert.

| Rotor | Verschiedene Schaufeln im Vergleich mit dem Original |
|---|---|
| ![CAD-Modell des Rotors](images/rotor-assembly.png) | ![Umrisse der verschiedenen Schaufeln](images/blade-variants.png) |

## Simulation

Die Schwingungen wurden mit ANSYS Mechanical simuliert. Dabei wurde auch die Belastung durch die Drehung beachtet. Der Rotor ist symmetrisch. Deshalb war nur ein Teil für die Simulation nötig. Die Farben zeigen die Verformung: Blau bedeutet wenig, Rot bedeutet viel.

| Biegung | Torsion | Biegung und Torsion zusammen |
|---|---|---|
| ![Biegung](images/mode-bending.png) | ![Torsion](images/mode-torsion.png) | ![Biegung und Torsion](images/mode-combined.png) |

## Ergebnis

Die Abweichungen sind bei niedriger Drehzahl am wichtigsten. Bei hoher Drehzahl wird der Rotor durch die Drehung steifer. Deshalb haben die Abweichungen dann weniger Einfluss.

Konstruktionsdaten und Zahlen aus der Simulation sind nicht in diesem Repository.

## Veröffentlichung

„Effect of Non-Uniform Blade Geometry on Vibration Characteristics of Compressor Rotor“, Beitrag NAPC2022-77, National Aerospace Propulsion Conference, IIT Bombay, Dezember 2022.

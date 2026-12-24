# Compressor rotor vibration analysis

Bachelor's thesis, CSIR-National Aerospace Laboratories, Propulsion Division, Bengaluru, India  
October 2021 to June 2022

[Deutsch](#deutsch)

This project investigated how small manufacturing deviations in the blades affect the vibration behaviour of an axial compressor rotor, a key component of aircraft engines. It was carried out in a student team.

**Tools:** CATIA V5, ANSYS Mechanical

## Modelling

The rotor assembly and several blade variants were modelled in CATIA V5.

| Rotor assembly | Blade variants overlaid on the original design |
|---|---|
| ![CAD model of the rotor assembly](images/rotor-assembly.png) | ![Outlines of the blade variants](images/blade-variants.png) |

## Simulation

Pre-stressed modal analyses were run in ANSYS Mechanical. Because the rotor is cyclically symmetric, a single sector could represent the entire rotor. The colours show relative deformation, from blue (low) to red (high).

| Bending mode | Torsion mode | Combined bending and torsion |
|---|---|---|
| ![Bending mode](images/mode-bending.png) | ![Torsion mode](images/mode-torsion.png) | ![Combined mode](images/mode-combined.png) |

## Result

The deviations matter most at low speeds. At higher speeds, the stiffening effect of rotation increasingly dominates.

Design data and numerical results are not included in this repository.

## Publication

"Effect of Non-Uniform Blade Geometry on Vibration Characteristics of Compressor Rotor", paper NAPC2022-77, National Aerospace Propulsion Conference, IIT Bombay, December 2022.

## Deutsch

In meiner Bachelorarbeit haben wir den Rotor von einem Axialverdichter untersucht. Das ist ein wichtiger Teil von einem Flugzeugtriebwerk. Unsere Frage war: Wie ändern sich die Schwingungen, wenn die Schaufeln nicht ganz genau gefertigt sind?

Wir haben den Rotor in CATIA V5 modelliert und die Schwingungen mit ANSYS Mechanical simuliert. Das Ergebnis: Die Abweichungen sind bei niedriger Drehzahl wichtiger als bei hoher Drehzahl.

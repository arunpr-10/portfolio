# Micro-Electro-Mechanical System (MEMS) Microphone

**English** | [Deutsch](README.de.md)

Study project, Technische Hochschule Deggendorf, Germany  
Case Study: Mechatronic System Simulation, October 2024 to January 2025  
Team project

MEMS microphones are tiny sound sensors made on silicon chips. They are used in phones, headphones and hearing aids. This project identified the right type for each application by comparing the two main types, capacitive and piezoelectric, in terms of sensitivity, noise, robustness and power consumption. A team of six also examined how they can be improved.

| | Capacitive | Piezoelectric |
|---|---|---|
| How it works | Sound moves a thin diaphragm and changes the capacitance | Sound bends a material that produces a voltage |
| Strengths | Sensitive, low noise, mature technology | Robust, suitable for battery-powered devices |
| Weaknesses | Sensitive to dust and humidity, needs an extra voltage | Weaker signal, more noise of its own |

## Result

- Capacitive microphones are sensitive with little noise, so they suit phones and headphones.
- Piezoelectric microphones are more robust and suit special fields such as healthcare and aerospace.
- New materials such as graphene and silicon carbide, as well as better packaging, can improve them further.

## Simulation

The bending of a tiny cantilever beam under sound pressure was modelled in MATLAB.

The animation shows the calculated bending of a silicon beam, 100 µm long and 1 µm thick, for a 1 kHz tone at 160 dB. The sound pressure moves the beam (orange) up and down, and its tip draws the sound wave (blue). The largest deflection of the tip is about 2.7 µm. The movement is drawn larger than in reality.

![Animation: a cantilever beam bends and its tip draws the sound wave](images/beam-labelled-en.gif)

The two graphs show the same calculation in detail.

| Bending along the beam | Movement of the tip during one sound wave |
|---|---|
| ![Graph: the bending grows from the fixed end to 2.7 µm at the free tip](images/graph-beam-en.png) | ![Graph: the tip moves between +2.7 and −2.7 µm within one millisecond](images/graph-tip-en.png) |

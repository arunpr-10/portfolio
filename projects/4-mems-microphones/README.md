# Micro-Electro-Mechanical System (MEMS) Microphone

**English** | [Deutsch](README.de.md)

Study project, Technische Hochschule Deggendorf, Germany  
Case Study: Mechatronic System Simulation, October 2024 to January 2025  
Team project

MEMS microphones are tiny sound sensors made on silicon chips. They are used in phones, headphones and hearing aids. As a team of six, we compared the two main types and looked at how they can be improved.

| | Capacitive | Piezoelectric |
|---|---|---|
| How it works | Sound moves a thin diaphragm and changes the capacitance | Sound bends a material that produces a voltage |
| Strengths | Sensitive, low noise, mature technology | Robust, suitable for battery-powered devices |
| Weaknesses | Sensitive to dust and humidity, needs an extra voltage | Weaker signal, more noise of its own |

## Simulation

We used MATLAB to model how a tiny cantilever beam bends under sound pressure.

The animation shows the calculated bending of a silicon beam, 100 µm long and 1 µm thick, for a 1 kHz tone at 160 dB.

![Animation of a cantilever beam bending during one sound wave](images/beam-bending.gif)

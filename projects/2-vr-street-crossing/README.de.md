# Aus der Sicht von Fußgängern: Straße überqueren in Virtual Reality

[English](README.md) | **Deutsch**

Studienprojekt, Technische Hochschule Deggendorf, Deutschland  
März 2025 bis Juli 2025  
Note: 1,0

Ich habe ein Team von sieben Studenten geleitet. Das Team hat einen Simulator entwickelt. Man trägt eine VR-Brille und geht über eine Straße mit viel Verkehr. Die Straße liegt vor unserer Hochschule. So kann man ohne Gefahr untersuchen, wie Fußgänger den Verkehr einschätzen.

**Programme und Geräte:** Unity, C#, Meta Quest 3, Meta XR SDK, Blender

![Die Spielfigur folgt den Münzen über die Straße zum Campus](images/player-crossing.jpg)

## Funktionen

- Es gibt drei Level. Die Autos werden schneller, der Verkehr wird dichter und es gibt mehr Ablenkung.
- Das System erkennt die Bewegungen vom ganzen Körper ohne zusätzliche Geräte.
- Die Autos folgen festen Punkten. Sie erscheinen und verschwinden am Ende der Straße.
- Virtuelle Fußgänger finden ihren Weg selbst. Dafür wird NavMesh von Unity benutzt.
- Münzen zeigen den sicheren Weg über die Straße, und man bekommt für sie Punkte.
- Kurze Szenen erklären die Aufgabe in jedem Level.

## Bilder

| Plan der Straße | Punkte für die Autos |
|---|---|
| ![Die Straße von oben](images/road-layout.jpg) | ![Punkte auf der Straße](images/checkpoints.jpg) |

| Verkehr | Virtuelle Fußgänger |
|---|---|
| ![Der Verkehr im Unity-Editor](images/traffic-system.jpg) | ![Ein virtueller Fußgänger wählt ein neues Ziel](images/virtual-pedestrians.jpg) |

![Blick durch die VR-Brille: Münzen zeigen den Weg über die Straße](images/user-view.jpg)

## Code

Diese C#-Skripte steuern die Simulation in Unity.

| Ordner | Inhalt |
|---|---|
| `code/Levels` | Nächstes Level laden, Level neu starten und zwischen den Szenen überblenden |
| `code/Pedestrians` | Virtuelle Fußgänger erstellen und zu zufälligen Zielen gehen lassen |
| `code/Traffic` | Autos am Ende der Straße entfernen |
| `code/Coins` | Münzen sammeln und Punkte anzeigen |
| `code/Story` | Text Buchstabe für Buchstabe zeigen, passend zur Sprachaufnahme |
| `code/Player` | Position der Person speichern und nach einem Szenenwechsel wieder laden |

Die Skripte sind zum Lesen gedacht. Das ganze Unity-Projekt ist nicht hier, weil es sehr groß ist und Assets von anderen Anbietern enthält.

## Hinweis zu den Modellen

Die Simulation benutzt 3D-Modelle, Animationen und Unity-Assets von anderen Anbietern, zum Beispiel Figuren von Mixamo und ein Asset für die Steuerung der Autos. Sie sind nicht in diesem Repository.

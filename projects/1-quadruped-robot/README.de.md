# Autonomes Navigationssystem auf einem vierbeinigen Roboter zum Transport von Paketen

[English](README.md) | **Deutsch**

Studienprojekt, Technische Hochschule Deggendorf, Deutschland  
Oktober 2025 bis Februar 2026

Ich habe ein Team von sechs Studenten geleitet. Das Team hat ein Navigationssystem für den Roboter Unitree Go2 entwickelt. Er hat vier Beine und soll auf dem Campus Post von einem Gebäude zum anderen bringen. Mit diesem System ist der Roboter von der Poststelle zum Ziel gelaufen und hat dabei Hindernisse vermieden.

**Hardware:** Unitree Go2, ESP32, GPS-Empfänger NEO-6, Orientierungssensor BNO055, Ultraschallsensoren HC-SR04, OLED-Display  
**Software:** Arduino (C++), HTML und JavaScript für die Webseite

## Lieferweg

Der Roboter läuft über den Campus in Deggendorf von Gebäude B zu Gebäude H.

<img src="images/delivery-route-de.png" width="700" alt="Karte vom Campus mit dem Weg von Gebäude B zu Gebäude H">

## So funktioniert es

1. Man wählt auf einer Webseite ein Ziel aus. Die Webseite läuft auf dem Controller des Roboters.
2. Das System rechnet die GPS-Positionen um und vergleicht sie mit Wegpunkten auf der Strecke.
3. Der Orientierungssensor hält den Roboter auf dem richtigen Kurs und steuert die Drehungen.
4. Ultraschallsensoren erkennen Hindernisse. Der Roboter stoppt, prüft beide Seiten und geht vorbei.
5. Sicherheit ist am wichtigsten: Zuerst weicht der Roboter dem Hindernis aus, danach folgt er wieder dem Weg.

![Ablauf der Steuerung](images/control-logic.png)

## Sensoren

| Testaufbau | Schaltplan |
|---|---|
| ![Sensoren und Controller auf einer Steckplatine](images/sensor-kit.png) | ![Schaltplan der Sensoren](images/wiring-diagram.png) |

Es gibt auch einen LiDAR-Sensor und ein Kameramodul. Der LiDAR-Sensor erkennt Hindernisse, die weiter weg sind.

## Code

| Ordner | Inhalt |
|---|---|
| `code/RobotNav` | Navigation mit festen Zeiten für Laufen und Ausrichten |
| `code/RobotNavVirtualWall` | Version mit einer virtuellen Wand neben der Strecke |

Vor dem Hochladen muss man oben im Programm eigene Werte für `WIFI_NAME` und `WIFI_PASSWORD` eintragen. Die Wegpunkte passen nur zum Campus in Deggendorf.

Diese Arduino-Bibliotheken sind nötig: TinyGPSPlus, Adafruit GFX, Adafruit SSD1306, Adafruit BNO055, Adafruit MCP4728, Adafruit MCP23017.

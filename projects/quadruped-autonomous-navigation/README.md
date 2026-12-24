# Autonomous Navigation System for a Quadruped Robot for Package Transportation

Study project, Technische Hochschule Deggendorf, Germany  
October 2025 to February 2026

[Deutsch](#deutsch)

I led a team of six students in developing a navigation system that guides a four-legged robot, the Unitree Go2, across our university campus to deliver mail between buildings. With this system, the robot walked from the post building to its destination while avoiding obstacles.

**Hardware:** Unitree Go2, ESP32, NEO-6 GPS receiver, BNO055 orientation sensor, HC-SR04 ultrasonic sensors, OLED display  
**Software:** Arduino (C++), HTML and JavaScript for the web page

## How it works

1. The user selects a destination on a web page hosted by the robot's controller.
2. GPS positions are converted into local coordinates and compared with waypoints along the route.
3. The orientation sensor keeps the robot on its heading and controls its turns.
4. Ultrasonic sensors detect obstacles. The robot stops, checks both sides and steps around them.
5. Safety always comes first: avoiding an obstacle overrides following the route.

![Control logic of the navigation system](images/control-logic.png)

## Sensor kit

| Test setup | Wiring |
|---|---|
| ![Sensors and controllers on a breadboard](images/sensor-kit.png) | ![Wiring diagram of the sensor kit](images/wiring-diagram.png) |

The kit also includes a LiDAR sensor for detecting obstacles at longer distances and a camera module. The two programs below cover navigation with GPS, orientation and ultrasonic data; the LiDAR part is not included.

## Code

| Folder | Contents |
|---|---|
| `code/RobotNav` | Navigation with timed walking and alignment phases |
| `code/RobotNavVirtualWall` | Version with a virtual wall along the route |

Before uploading, set your own `WIFI_NAME` and `WIFI_PASSWORD` at the top of the program. The waypoints are specific to the campus in Deggendorf.

Required Arduino libraries: TinyGPSPlus, Adafruit GFX, Adafruit SSD1306, Adafruit BNO055, Adafruit MCP4728, Adafruit MCP23017.

## Deutsch

Ich habe ein Team von sechs Studenten geleitet. Wir haben ein Navigationssystem für einen Roboter mit vier Beinen entwickelt. Der Roboter soll auf dem Campus Post von einem Gebäude zum anderen bringen. Er benutzt GPS, einen Orientierungssensor und Ultraschallsensoren. Wenn ein Hindernis im Weg ist, bleibt er stehen und geht dann daran vorbei.

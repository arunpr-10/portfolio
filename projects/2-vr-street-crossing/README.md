# Pedestrian Perspective: Immersive Street Crossing in Virtual Reality

**English** | [Deutsch](README.de.md)

Study project, Technische Hochschule Deggendorf, Germany  
March 2025 to July 2025  
Grade: 1.0 (the best possible grade in Germany)

I led a team of seven students in developing a simulator in which users cross a busy road wearing a VR headset. Set on a virtual version of our university campus, it offers a safe and repeatable way to study how pedestrians judge traffic.

**Tools:** Unity, C#, Meta Quest 3, Meta XR SDK, Blender

![The player follows coins across the road to the campus](images/player-crossing.jpg)

## Features

- Three levels with increasing vehicle speed, traffic density and distraction
- Full-body tracking without external trackers
- Vehicles that follow checkpoints and appear and disappear at the ends of the road
- Virtual pedestrians that find their own way using Unity's NavMesh
- Coins that guide users along a safe path and count towards a score
- Story scenes that explain the task in each level

## Images

| Road layout | Checkpoints for the vehicles |
|---|---|
| ![Road layout from above](images/road-layout.jpg) | ![Checkpoints along the road](images/checkpoints.jpg) |

| Traffic system | Virtual pedestrians |
|---|---|
| ![Traffic system in the Unity editor](images/traffic-system.jpg) | ![A virtual pedestrian choosing a new destination](images/virtual-pedestrians.jpg) |

![View through the headset: coins lead across the road](images/user-view.jpg)

## Code

These C# scripts control the simulation in Unity.

| Folder | Contents |
|---|---|
| `code/Levels` | Change to the next level, restart a level and fade between scenes |
| `code/Pedestrians` | Create virtual pedestrians near the user and let them walk to random destinations on the NavMesh |
| `code/Traffic` | Remove vehicles at the end of the road |
| `code/Coins` | Collect coins and show the score |
| `code/Story` | Show the story text letter by letter in time with the voice recording |
| `code/Player` | Save the position of the user and restore it after a scene change |

The scripts are meant for reading. The complete Unity project is not part of this repository because of its size and the third-party assets.

## Credits

The simulation uses third-party 3D models, animations and Unity assets, including Mixamo characters and a checkpoint-based car AI asset. They are not included in this repository.

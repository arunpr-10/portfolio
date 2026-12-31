# Collapsible Core for Injection Molding

**English** | [Deutsch](README.de.md)

Study project, Technische Hochschule Deggendorf, Germany  
March 2025 to July 2025  
Team project, grade: 2.0

A core shapes the inside of a plastic part during injection molding. If the part has internal features such as locking edges, a rigid core cannot be pulled out without damaging it. A collapsible core solves this problem: it folds inwards and releases the part.

In this team project, a square collapsible core with eight moving segments was designed and a prototype was built. The DME S-Core served as the reference.

**Tools:** SolidWorks, IceSL, Lua, engineering drawing, FDM 3D printing

![Assembled collapsible core](images/core-assembly-cad.png)

## Parts

The core consists of a central core pin, four side segments, four sliding guides and a two-part base plate.

![Core pin, side segment, sliding guide and two-part base plate](images/core-parts-cad.png)

From left to right: core pin, side segment, sliding guide and base plate.

## How it works

When the core pin moves back, its angled faces pull the side segments and sliding guides inwards. The core is designed to shrink by 20 percent.

| Expanded | Collapsed |
|---|---|
| ![Core in the expanded position](images/core-expanded-cad.png) | ![Core in the collapsed position](images/core-collapsed-cad.png) |

The pictures show the slots for the movement of the segments.

The finished part can then be removed easily. This allows faster production and a good surface finish.

<img src="images/core-ejection-cad.png" width="480" alt="The finished part leaves the collapsed core">

## Prototype and validation

The prototype was printed on an FDM machine. To check how the core works, its movement was simulated with a multi-component CAD assembly in SolidWorks.

## Code

The parts are modelled with Lua scripts. IceSL is a slicing software that prepares the Lua model and slices it into layers for 3D printing. All dimensions come from parameters, so the size of the core can be changed with sliders.

| File | Contents |
|---|---|
| `Assembly.lua` | Complete assembly with sliders for the movement, the cap and a section view |
| `Parameters.lua` | Dimensions, collapse percentage and shape functions |
| `Sides.lua`, `Corners.lua` | Side segments and sliding guides in the corners |
| `CentrePinTrial.lua` | Core pin |
| `SidesScaledUp.lua`, `CornersScaledUp.lua` | Slightly larger shapes that cut the channels into the core pin |
| `UnderCut.lua` | Cap with undercut, the molded part |
| `New_Base.lua` | Two-part base plate with slots and screw holes |

To see the movement, download the `code` folder, open `Assembly.lua` in IceSL and use the sliders "Movement" and "Remove Cap".

## Applications

- Switch housings with internal locking
- Device housings with threads
- Mobile phone holders

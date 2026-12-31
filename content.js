// Edit these lists to update the site. Give every text in English (en) and German (de).
// A section stays hidden while its list is empty.
const projects = [
  {
    name: { en: "Autonomous Navigation System on a Quadruped Robot for Package Transportation", de: "Autonomes Navigationssystem auf einem vierbeinigen Roboter zum Transport von Paketen" },
    meta: { en: "October 2025 to February 2026 · Team lead, team of six", de: "Oktober 2025 bis Februar 2026 · Teamleitung, sechs Studenten" },
    text: {
      en: "A navigation system that guides the four-legged robot Unitree Go2 across Technische Hoch\u00adschule Deggen\u00addorf to deliver mail. It fuses IMU and GNSS data for stable, straight walking and uses ultrasonic sensors and LiDAR to detect near and far obstacles.",
      de: "Ein Navigationssystem für den vierbeinigen Roboter Unitree Go2, der an der Technischen Hochschule Deggendorf Post bringt. Mit IMU und GNSS läuft er stabil und gerade. Mit Ultraschall und LiDAR erkennt er nahe und weite Hindernisse."
    },
    tools: "Unitree Go2, ESP32, Arduino (C++), LiDAR, IMU, GNSS",
    image: "projects/1-quadruped-robot/images/sensor-kit.png",
    alt: { en: "Sensors and controllers of the navigation system on a breadboard", de: "Sensoren und Controller vom Navigationssystem auf einem Steckbrett" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/1-quadruped-robot"
  },
  {
    name: { en: "Pedestrian Perspective: Immersive Street Crossing in Virtual Reality", de: "Aus der Sicht von Fußgängern: Straße überqueren in Virtual Reality" },
    meta: { en: "March 2025 to July 2025 · Team lead, team of seven · Grade 1.0", de: "März 2025 bis Juli 2025 · Teamleitung, sieben Studenten · Note 1,0" },
    text: {
      en: "A simulator that guides users across a busy road in a virtual version of Technische Hochschule Deggendorf. With three levels and instructions before every level, it offers a safer way to study how pedestrians judge traffic.",
      de: "Dieser Simulator führt die Nutzer über eine Straße mit viel Verkehr vor einem virtuellen Modell der Technischen Hochschule Deggendorf. Es gibt drei Level und vor jedem Level eine Anleitung. So kann man sicherer untersuchen, wie Fußgänger den Verkehr einschätzen."
    },
    tools: "Unity, Meta Quest 3, Meta XR SDK",
    image: "projects/2-vr-street-crossing/images/player-crossing.jpg",
    alt: { en: "The player follows coins across the road to the campus", de: "Die Spielfigur folgt den Münzen über die Straße zum Campus" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/2-vr-street-crossing"
  },
  {
    name: { en: "Collapsible Core for Injection Molding", de: "Faltkern für das Spritzgießen" },
    meta: { en: "March 2025 to July 2025 · Team project · Grade 2.0", de: "März 2025 bis Juli 2025 · Teamprojekt · Note 2,0" },
    text: {
      en: "A collapsible core for molding plastic parts with undercuts (internal locking edges). After molding, the core folds inwards and the part is ejected without damage, which allows faster production and a good surface finish. The prototype was 3D printed on a Fused Deposition Modelling (FDM) machine.",
      de: "Ein Faltkern für Kunststoffteile mit Hinterschneidungen (Kanten auf der Innenseite). Nach dem Spritzgießen klappt der Kern nach innen und man kann das Teil ohne Schäden herausnehmen. Das ermöglicht eine schnellere Produktion und eine gute Oberfläche. Der Prototyp wurde mit einem 3D-Drucker (Fused Deposition Modelling, FDM) hergestellt."
    },
    tools: { en: "SolidWorks, IceSL, Lua, engineering drawing, FDM 3D printing", de: "SolidWorks, IceSL, Lua, technische Zeichnungen, FDM-3D-Druck" },
    video: "projects/3-collapsible-core/images/core-ejection.mp4",
    image: "projects/3-collapsible-core/images/core-closed.png",
    alt: { en: "Animation: the pin moves down, the core folds inwards and the pink cap comes off", de: "Animation: Der Stift geht nach unten, der Kern klappt nach innen und die rosa Kappe löst sich" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/3-collapsible-core"
  },
  {
    name: { en: "Micro-Electro-Mechanical System (MEMS) Microphone", de: "Mikrofon als mikroelektromechanisches System (MEMS)" },
    meta: { en: "October 2024 to January 2025 · Team of six", de: "Oktober 2024 bis Januar 2025 · Team mit sechs Studenten" },
    text: {
      en: "MEMS microphones are tiny sound sensors in phones and hearing aids. By comparing the sensitivity, noise, robustness and power consumption of the two main types, this project identified the right type for each use: capacitive for clear sound in phones and headphones, piezoelectric for robust devices in healthcare and aerospace. A MATLAB model shows how sound pressure bends a tiny cantilever beam.",
      de: "MEMS-Mikrofone sind sehr kleine Mikrofone in Handys und Hörgeräten. In diesem Projekt wurden Empfindlichkeit, Rauschen, Robustheit und Stromverbrauch der zwei wichtigsten Arten verglichen. Das Ergebnis: Kapazitive Mikrofone passen gut zu Handys und Kopfhörern. Piezoelektrische Mikrofone sind robuster und passen gut zu Medizin und Luftfahrt. Ein Modell in MATLAB zeigt, wie Schall einen kleinen Balken bewegt."
    },
    tools: "MATLAB",
    video: "projects/4-mems-microphones/images/beam-wave.mp4",
    start: 0.76,
    image: "projects/4-mems-microphones/images/beam-wave.png",
    alt: { en: "Animation: a tiny cantilever beam bends up and down and its tip draws the sound wave", de: "Animation: Ein kleiner Balken bewegt sich nach oben und unten und seine Spitze zeichnet die Schallwelle" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/4-mems-microphones"
  },
];

const coursework = [
  { en: "Cyber-Physical Systems", de: "Cyber-physische Systeme" },
  { en: "Advanced Robotics", de: "Robotik für Fortgeschrittene" },
  { en: "Autonomous Systems", de: "Autonome Systeme" },
  { en: "Case Study: Cooperative and Autonomous Systems", de: "Fallstudie: Kooperative und autonome Systeme" },
  { en: "Advanced Modeling and Simulation", de: "Weiterführende Modellierung und Simulation" },
  { en: "Case Study: Mechatronic System Simulation", de: "Fallstudie: Mechatronische Systemsimulation" },
  { en: "Human Machine Interfaces: VR/AR", de: "Mensch-Maschine-Schnittstellen: VR/AR" },
  { en: "Case Study: VR/AR in System Engineering", de: "Fallstudie: VR/AR in der Systemtechnik" },
  { en: "Technologies of Additive Manufacturing", de: "Technologien der additiven Fertigung" },
  { en: "AM Production Processes", de: "Produktionsprozesse der Additiven Fertigung" },
  { en: "Case Study: Cyber-Physical Production Systems Using AM", de: "Fallstudie: Cyber-physische Produktionssysteme der Additiven Fertigung" },
  { en: "Functional Safety: Principles and Design", de: "Funktionale Sicherheit: Grundlagen und Design" },
  { en: "Machine Learning for Engineers I", de: "Maschinelles Lernen für Ingenieure I" },
];

// Bachelor's subjects that fit the master's degree
const bachelorSubjects = [
  { en: "Mechatronics", de: "Mechatronik" },
  { en: "Automation and Robotics", de: "Automatisierung und Robotik" },
  { en: "Control Engineering", de: "Regelungstechnik" },
  { en: "Electric Vehicles", de: "Elektrofahrzeuge" },
  { en: "Finite Element Methods", de: "Finite-Elemente-Methoden" },
  { en: "Computer Aided Modelling and Analysis Lab", de: "Labor für computergestützte Modellierung und Analyse" },
  { en: "Computer Aided Design and Manufacturing", de: "Computergestützte Konstruktion und Fertigung (CAD/CAM)" },
  { en: "Computer Integrated Manufacturing Lab", de: "Labor für computerintegrierte Fertigung" },
  { en: "Design of Machine Elements I and II", de: "Maschinenelemente I und II" },
  { en: "Kinematics of Machines", de: "Kinematik von Maschinen" },
  { en: "Dynamics of Machines", de: "Maschinendynamik" },
  { en: "Mechanics of Materials", de: "Festigkeitslehre" },
  { en: "Mechanical Measurements and Metrology", de: "Mechanische Messtechnik" },
  { en: "Basic Electronics", de: "Grundlagen der Elektronik" },
  { en: "C Programming for Problem Solving", de: "Programmieren in C" }
];
const skills = [
  {
    group: { en: "CAD", de: "CAD" },
    items: [
      { en: "CATIA V5 (incl. VBA macros)", de: "CATIA V5 (mit VBA-Makros)" },
      { en: "Solid Edge", de: "Solid Edge" },
      { en: "Onshape", de: "Onshape" },
      { en: "Fusion 360", de: "Fusion 360" }
    ]
  },
  {
    group: { en: "Simulation and CAE", de: "Simulation und CAE" },
    items: [
      { en: "Ansys Mechanical", de: "Ansys Mechanical" },
      { en: "HyperMesh", de: "HyperMesh" },
      { en: "Modal analysis", de: "Modalanalyse" }
    ]
  },
  {
    group: { en: "Programming", de: "Programmierung" },
    items: [
      { en: "Arduino (C++)", de: "Arduino (C++)" },
      { en: "MATLAB", de: "MATLAB" },
      { en: "HTML", de: "HTML" },
      { en: "JavaScript", de: "JavaScript" },
      { en: "Lua scripts", de: "Lua-Skripte" },
      { en: "VBA", de: "VBA" },
      { en: "AI coding agents (Google AI Studio, Claude)", de: "KI-Programme (Google AI Studio, Claude)" }
    ]
  },
  {
    group: { en: "Electronics", de: "Elektronik" },
    items: [
      { en: "ESP32", de: "ESP32" },
      { en: "NEO-6 GPS receiver", de: "GPS-Empfänger NEO-6" },
      { en: "BNO055 orientation sensor", de: "Orientierungssensor BNO055" },
      { en: "HC-SR04 ultrasonic sensors", de: "Ultraschallsensoren HC-SR04" },
      { en: "OLED display", de: "OLED-Display" }
    ]
  },
  {
    group: { en: "Virtual reality", de: "Virtual Reality" },
    items: [
      { en: "Unity", de: "Unity" },
      { en: "Meta Quest 3", de: "Meta Quest 3" },
      { en: "Meta XR SDK", de: "Meta XR SDK" },
      { en: "Blender", de: "Blender" }
    ]
  },
  {
    group: { en: "3D printing", de: "3D-Druck" },
    items: [
      { en: "FDM 3D printing", de: "FDM-3D-Druck" },
      { en: "IceSL", de: "IceSL" }
    ]
  },
  {
    group: { en: "Technical documentation", de: "Technische Dokumentation" },
    items: [
      { en: "Technical drawings with GD&T", de: "Technische Zeichnungen mit GD&T" }
    ]
  },
  {
    group: { en: "Quality", de: "Qualität" },
    items: [
      { en: "ISO 13485", de: "ISO 13485" }
    ]
  },
  {
    group: { en: "Software", de: "Software" },
    items: [
      { en: "SAP Engineering Control Center", de: "SAP Engineering Control Center" },
      { en: "Microsoft Excel", de: "Microsoft Excel" },
      { en: "Microsoft Word", de: "Microsoft Word" },
      { en: "Microsoft PowerPoint", de: "Microsoft PowerPoint" }
    ]
  },
  {
    group: { en: "Languages", de: "Sprachen" },
    items: [
      { en: "English: fluent (C1)", de: "Englisch: fließend (C1)" },
      { en: "German: B1", de: "Deutsch: B1" },
      { en: "Tamil: native", de: "Tamil: Muttersprache" }
    ]
  }
];

const softSkills = [
  { en: "Team leadership", de: "Teamleitung" },
  { en: "Initiative", de: "Eigeninitiative" },
  { en: "Collaboration", de: "Zusammenarbeit" },
  { en: "Communication", de: "Kommunikation" },
  { en: "Analytical thinking", de: "Analytisches Denken" },
  { en: "Structured working", de: "Strukturiertes Arbeiten" },
];

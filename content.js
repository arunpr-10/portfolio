// Edit these lists to update the site. Give every text in English (en) and German (de).
// A section stays hidden while its list is empty.
const projects = [
  {
    when: { en: "October 2025 to February 2026", de: "Oktober 2025 bis Februar 2026" },
    name: { en: "Autonomous Navigation System for a Quadruped Robot for Package Transportation", de: "Autonomes Navigationssystem für einen vierbeinigen Roboter zum Transport von Paketen" },
    text: {
      en: "Led a team of six students in developing a navigation system for the Unitree Go2 robot, which carries mail across the campus and avoids obstacles.",
      de: "Ich habe ein Team von sechs Studenten geleitet. Der Roboter Unitree Go2 bringt Post über den Campus und vermeidet Hindernisse."
    },
    points: [
      { en: "Fused IMU and GNSS data for stable, straight walking", de: "IMU- und GNSS-Daten für stabiles, gerades Laufen kombiniert" },
      { en: "Combined ultrasonic sensors and LiDAR to detect near and far obstacles", de: "Ultraschall und LiDAR für nahe und weite Hindernisse kombiniert" },
      { en: "Used AI coding agents to analyse and improve obstacle behaviour", de: "Verhalten bei Hindernissen mit KI-Programmen verbessert" },
      { en: "Documented the outdoor navigation tests and their results", de: "Tests im Freien und Ergebnisse in Berichten dokumentiert" }
    ],
    tools: "Unitree Go2, ESP32, Arduino (C++), LiDAR, IMU, GNSS",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/1-quadruped-robot"
  },
  {
    when: { en: "March 2025 to July 2025", de: "März 2025 bis Juli 2025" },
    name: { en: "Pedestrian Perspective: Immersive Street Crossing in Virtual Reality", de: "Aus der Sicht von Fußgängern: Straße überqueren in Virtual Reality" },
    text: {
      en: "A VR simulator set on a virtual version of our campus, for studying safely how pedestrians judge traffic. Graded 1.0.",
      de: "Ein VR-Simulator mit unserem Campus. So kann man ohne Gefahr untersuchen, wie Fußgänger den Verkehr einschätzen. Note 1,0."
    },
    points: [
      { en: "Led a team of seven students to a working Meta Quest 3 simulator", de: "Team mit sieben Studenten bis zum fertigen Simulator geleitet" },
      { en: "Designed three levels with a coin score system and story scenes", de: "Drei Level mit Münzen als Punktesystem und Szenen entwickelt" },
      { en: "Integrated 3D campus models and adapted the camera to the user", de: "3D-Modelle vom Campus eingebaut und die Kamera angepasst" }
    ],
    tools: "Unity, Meta Quest 3, Meta XR SDK",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/2-vr-street-crossing"
  },
  {
    when: { en: "March 2025 to July 2025", de: "März 2025 bis Juli 2025" },
    name: { en: "Collapsible Core for Injection Molding", de: "Faltkern für das Spritzgießen" },
    text: {
      en: "A square mold core that folds inwards, so that plastic parts with internal locking edges can be ejected without damage. Team project, graded 2.0.",
      de: "Ein Kern, der nach dem Spritzgießen kleiner wird. So kann man Kunststoffteile mit inneren Kanten leicht herausnehmen. Teamprojekt, Note 2,0."
    },
    points: [
      { en: "Designed the core and 3D printed a prototype on an FDM machine", de: "Faltkern konstruiert und Prototyp mit FDM-3D-Drucker gedruckt" },
      { en: "Validated its function by simulating the movement in SolidWorks", de: "Bewegung in SolidWorks simuliert und die Funktion geprüft" }
    ],
    tools: { en: "SolidWorks, engineering drawing, FDM 3D printing", de: "SolidWorks, technische Zeichnungen, FDM-3D-Druck" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/3-collapsible-core"
  },
  {
    when: { en: "October 2024 to January 2025", de: "Oktober 2024 bis Januar 2025" },
    name: { en: "Micro-Electro-Mechanical System (MEMS) Microphone", de: "Mikrofon als mikroelektromechanisches System (MEMS)" },
    text: {
      en: "Comparison of capacitive and piezoelectric MEMS microphones, the tiny sound sensors in phones and hearing aids. Team of six students.",
      de: "Vergleich von kapazitiven und piezoelektrischen MEMS-Mikrofonen, zum Beispiel für Handys und Kopfhörer. Team mit sechs Studenten."
    },
    points: [
      { en: "Compared sensitivity, noise, robustness and power consumption", de: "Empfindlichkeit, Rauschen und Stromverbrauch verglichen" },
      { en: "Modelled in MATLAB how a tiny cantilever beam bends under sound", de: "Bewegung von einem kleinen Balken durch Schall in MATLAB modelliert" }
    ],
    tools: "MATLAB",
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
const skills = [
  {
    group: { en: "Design and simulation", de: "Konstruktion und Simulation" },
    items: [
      { en: "CATIA V5", de: "CATIA V5" },
      { en: "SolidWorks", de: "SolidWorks" },
      { en: "Technical drawings with GD&T", de: "Technische Zeichnungen mit GD&T" },
      { en: "FDM 3D printing", de: "FDM-3D-Druck" },
      { en: "ANSYS Mechanical", de: "ANSYS Mechanical" },
      { en: "MATLAB", de: "MATLAB" }
    ]
  },
  {
    group: { en: "Programming and electronics", de: "Programmierung und Elektronik" },
    items: [
      { en: "Arduino (C++)", de: "Arduino (C++)" },
      { en: "ESP32", de: "ESP32" },
      { en: "Sensors: IMU, GNSS, LiDAR, ultrasonic", de: "Sensoren: IMU, GNSS, LiDAR, Ultraschall" },
      { en: "VBA", de: "VBA" },
      { en: "Unity", de: "Unity" },
      { en: "AI coding agents", de: "KI-Programme für das Programmieren" }
    ]
  },
  {
    group: { en: "Quality and documentation", de: "Qualität und Dokumentation" },
    items: [
      { en: "ISO 13485", de: "ISO 13485" },
      { en: "SAP Engineering Control Center", de: "SAP Engineering Control Center" },
      { en: "Microsoft Excel", de: "Microsoft Excel" },
      { en: "Microsoft Word", de: "Microsoft Word" }
    ]
  },
];

const softSkills = [
  { en: "Team leadership", de: "Teamleitung" },
  { en: "Initiative", de: "Eigeninitiative" },
  { en: "Collaboration", de: "Zusammenarbeit" },
  { en: "Communication", de: "Kommunikation" },
  { en: "Analytical thinking", de: "Analytisches Denken" },
  { en: "Structured working", de: "Strukturiertes Arbeiten" },
];

// Edit these lists to update the site. Give every text in English (en) and German (de).
// A section stays hidden while its list is empty.
const projects = [
  {
    when: { en: "October 2025 to February 2026", de: "Oktober 2025 bis Februar 2026" },
    name: { en: "Autonomous Navigation System for a Quadruped Robot for Package Transportation", de: "Autonomes Navigationssystem für einen vierbeinigen Roboter zum Transport von Paketen" },
    text: {
      en: "I led a team of six students in developing a navigation system that guides a four-legged robot, the Unitree Go2, across our university campus to deliver mail between buildings. With this system, the robot walked from the post building to its destination while avoiding obstacles.",
      de: "Ich habe ein Team von sechs Studenten geleitet. Wir haben ein Navigationssystem für den Roboter Unitree Go2 entwickelt. Er hat vier Beine und soll auf dem Campus Post von einem Gebäude zum anderen bringen. Der Roboter ist von der Poststelle zum Ziel gelaufen und hat dabei Hindernisse vermieden."
    },
    points: [
      { en: "Enabled stable linear walking of the quadruped robot by fusing the IMU and GNSS data from its onboard sensor payload.", de: "Der Roboter läuft jetzt stabil und gerade über den Campus, weil ich die Daten von den Sensoren IMU und GNSS kombiniert habe." },
      { en: "Extended the obstacle detection from short to long range by combining the ultrasonic sensors with a LiDAR sensor.", de: "Der Roboter erkennt nahe und weite Hindernisse, weil ich Ultraschallsensoren mit einem LiDAR-Sensor kombiniert habe." },
      { en: "Optimised the robot's performance by using AI coding agents to analyse its behaviour during the detection of obstacles.", de: "Ich habe den Roboter verbessert, indem ich mit KI-Programmen analysiert habe, wie er auf verschiedene Hindernisse reagiert." },
      { en: "Made the outdoor navigation tests traceable by documenting the test procedures and results in reports written in Microsoft Word.", de: "Man kann die Tests im Freien gut nachvollziehen, weil ich den Ablauf und die Ergebnisse in Berichten dokumentiert habe." }
    ],
    tools: "Unitree Go2, ESP32, Arduino (C++), LiDAR, IMU, GNSS",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/quadruped-autonomous-navigation"
  },
  {
    when: { en: "March 2025 to June 2025", de: "März 2025 bis Juni 2025" },
    name: { en: "Virtual reality street crossing", de: "Straße überqueren in Virtual Reality" },
    text: {
      en: "A simulator in which users cross a busy road wearing a VR headset. Set on a virtual version of our university campus, it offers a safe and repeatable way to study how pedestrians judge traffic.",
      de: "In diesem Simulator trägt man eine VR-Brille und geht über eine Straße mit viel Verkehr. Die Straße liegt vor unserer Hochschule. So kann man ohne Gefahr untersuchen, wie Fußgänger den Verkehr einschätzen."
    },
    points: [
      { en: "Achieved the best possible grade of 1.0 by leading a team of seven students to a working simulator for the Meta Quest 3.", de: "Wir haben die beste Note 1,0 bekommen. Ich habe das Team mit sieben Studenten bis zum fertigen Simulator geleitet." },
      { en: "Guided users through three levels of increasing difficulty by designing a score system with coins and short story scenes.", de: "Die Personen finden sicher durch drei Level, weil ich ein Punktesystem mit Münzen und kurze Szenen entwickelt habe." },
      { en: "Created a realistic street scene by integrating 3D models of the campus and adapting the camera to each user's movements.", de: "Die Straße wirkt realistisch, weil ich 3D-Modelle vom Campus eingebaut und die Kamera an die Bewegungen angepasst habe." }
    ],
    tools: "Unity, Meta Quest 3, Meta XR SDK",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/vr-street-crossing"
  },
  {
    when: { en: "March 2025 to June 2025", de: "März 2025 bis Juni 2025" },
    name: { en: "Collapsible core for injection moulding", de: "Faltkern für das Spritzgießen" },
    text: {
      en: "Plastic parts with internal locking edges are difficult to remove from a rigid mould core. As a team, we worked on a square collapsible core that folds inwards after moulding, so that the finished part can be ejected without damage.",
      de: "Manche Kunststoffteile haben innen Kanten. Man kann sie nur schwer von einem normalen Kern nehmen. Wir haben im Team an einem Faltkern gearbeitet. Er wird nach dem Spritzgießen kleiner, und man kann das Teil leicht herausnehmen."
    },
    points: [
      { en: "Planned a 20 percent collapse of the core by arranging four side segments and four sliding guides around a central core pin.", de: "Der Kern soll 20 Prozent kleiner werden. Dafür haben wir vier Seitenteile und vier Führungen um einen Kernstift geplant." },
      { en: "Made the mechanism easy to understand by explaining every movement of the core in an animated video with 3D CAD models.", de: "Man versteht den Mechanismus leicht, weil wir jede Bewegung in einem Video mit 3D-CAD-Modellen erklärt haben." }
    ],
    grade: { en: "Grade: 2.0", de: "Note: 2,0" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/collapsible-core-injection-molding"
  },
  {
    when: { en: "October 2024 to January 2025", de: "Oktober 2024 bis Januar 2025" },
    name: { en: "MEMS microphones", de: "MEMS-Mikrofone" },
    text: {
      en: "MEMS microphones are tiny sound sensors found in phones, headphones and hearing aids. As a team of six, we compared the two main types, capacitive and piezoelectric, and examined how they can be improved.",
      de: "MEMS-Mikrofone sind sehr kleine Mikrofone. Man findet sie zum Beispiel in Handys und Kopfhörern. Wir haben in einem Team von sechs Studenten zwei Arten verglichen: kapazitive und piezoelektrische Mikrofone."
    },
    points: [
      { en: "Identified the strengths and limits of both microphone types by comparing sensitivity, noise, robustness and power consumption.", de: "Wir haben die Vorteile und Nachteile gefunden, indem wir Empfindlichkeit, Rauschen und Stromverbrauch verglichen haben." },
      { en: "Visualised how a microscopic cantilever beam bends under sound pressure by building a simple simulation model in MATLAB.", de: "Wir haben gezeigt, wie sich ein sehr kleiner Balken durch Schall bewegt, indem wir ein Modell in MATLAB erstellt haben." }
    ],
    tools: "MATLAB",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/mems-microphone"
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
      { en: "Technical drawings with GD&T", de: "Technische Zeichnungen mit GD&T" },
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

// Each soft skill has a short example that shows it.
const softSkills = [
  {
    name: { en: "Team leadership", de: "Teamleitung" },
    text: { en: "Led two student project teams of six and seven people.", de: "Ich habe zwei Teams mit sechs und sieben Studenten geleitet." }
  },
  {
    name: { en: "Initiative", de: "Eigeninitiative" },
    text: { en: "Introduced a defect tracker independently to improve drawing quality.", de: "Ich habe selbstständig eine Fehlerliste eingeführt." }
  },
  {
    name: { en: "Collaboration", de: "Zusammenarbeit" },
    text: { en: "Worked with international and cross-functional teams.", de: "Ich habe mit internationalen Teams und anderen Abteilungen gearbeitet." }
  },
  {
    name: { en: "Communication", de: "Kommunikation" },
    text: { en: "Took part in design reviews with suppliers and external vendors.", de: "Ich habe mit Lieferanten und externen Firmen über Konstruktionen gesprochen." }
  },
  {
    name: { en: "Analytical thinking", de: "Analytisches Denken" },
    text: { en: "Compared simulation results to assess the vibration of a compressor rotor.", de: "Ich habe Simulationen verglichen und die Schwingungen von einem Rotor bewertet." }
  },
  {
    name: { en: "Structured working", de: "Strukturiertes Arbeiten" },
    text: { en: "Documented test procedures and results in traceable reports.", de: "Ich habe Tests und Ergebnisse klar in Berichten dokumentiert." }
  },
];

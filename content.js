// Edit these lists to update the site. Give every text in English (en) and German (de).
// A section stays hidden while its list is empty.
const projects = [
  {
    when: { en: "Study project, October 2025 to February 2026", de: "Studienprojekt, Oktober 2025 bis Februar 2026" },
    name: { en: "Autonomous Navigation System for a Quadruped Robot for Package Transportation", de: "Autonomes Navigationssystem für einen vierbeinigen Roboter zum Transport von Paketen" },
    text: {
      en: "I led a team of six students in developing a navigation system that guides a four-legged robot, the Unitree Go2, across our university campus to deliver mail between buildings. With this system, the robot walked from the post building to its destination while avoiding obstacles.",
      de: "Ich habe ein Team von sechs Studenten geleitet. Wir haben ein Navigationssystem für den Roboter Unitree Go2 entwickelt. Er hat vier Beine und soll auf dem Campus Post von einem Gebäude zum anderen bringen. Der Roboter ist von der Poststelle zum Ziel gelaufen und hat dabei Hindernisse vermieden."
    },
    points: [
      { en: "Enabled stable linear walking of the quadruped robot by fusing the IMU and GNSS data from its onboard sensor payload.", de: "Ich habe die Daten von den Sensoren IMU und GNSS kombiniert. Dadurch kann der Roboter stabil und gerade laufen." },
      { en: "Deployed the sensor electronics of the robot by completing the wiring between the sensors, the controllers and the display.", de: "Ich habe die Elektronik für den Roboter aufgebaut und die Kabel zwischen Sensoren, Controllern und Display angeschlossen." },
      { en: "Planned the walking route by defining the waypoints that guide the robot from an open area to the post building on campus.", de: "Ich habe den Weg für den Roboter geplant. Wegpunkte führen ihn von einer freien Fläche auf dem Campus bis zur Poststelle." },
      { en: "Developed the obstacle avoidance with ultrasonic sensors, so that the robot stops, checks both sides and walks around objects.", de: "Ich habe die Erkennung von Hindernissen mit Ultraschall entwickelt. Der Roboter stoppt, prüft beide Seiten und geht vorbei." },
      { en: "Extended the obstacle detection to longer distances by using a LiDAR sensor in addition to the ultrasonic sensors.", de: "Ich habe auch einen LiDAR-Sensor benutzt. Er erkennt Hindernisse, die weiter weg sind als bei den Ultraschallsensoren." },
      { en: "Optimised the robot's performance by using AI coding agents to analyse its behaviour during the detection of obstacles.", de: "Ich habe mit KI-Programmen für das Programmieren analysiert, wie der Roboter auf Hindernisse reagiert, und ihn so verbessert." },
      { en: "Made the outdoor navigation tests traceable by documenting the test procedures and results in reports written in Microsoft Word.", de: "Ich habe die Tests im Freien dokumentiert. Den Ablauf und die Ergebnisse kann man in Testberichten in Microsoft Word nachlesen." }
    ],
    tools: "Unitree Go2, ESP32, Arduino (C++), LiDAR, IMU, GNSS",
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/quadruped-autonomous-navigation"
  },
  {
    when: { en: "Study project, March 2025 to June 2025", de: "Studienprojekt, März 2025 bis Juni 2025" },
    name: { en: "Virtual reality street crossing", de: "Straße überqueren in Virtual Reality" },
    text: {
      en: "I led a team of seven students in developing a simulator in which users cross a busy road wearing a VR headset. Set on a virtual version of our university campus, it offers a safe and repeatable way to study how pedestrians judge traffic. Three levels gradually increase the speed and density of the vehicles.",
      de: "Ich habe ein Team von sieben Studenten geleitet. Wir haben einen Simulator entwickelt. Man trägt eine VR-Brille und geht über eine Straße mit viel Verkehr. Die Straße liegt vor unserer Hochschule. So kann man ohne Gefahr untersuchen, wie Fußgänger den Verkehr einschätzen. Es gibt drei Level, und jedes Level ist schwieriger."
    },
    points: [
      { en: "Set up the development environment in Unity, so that the simulator runs on the Meta Quest 3 headset with the Meta XR SDK.", de: "Ich habe die Entwicklungsumgebung in Unity eingerichtet. So funktioniert der Simulator auf der VR-Brille Meta Quest 3." },
      { en: "Configured the 3D camera so that the view follows the movements of the user and adapts to the individual body height.", de: "Ich habe die 3D-Kamera eingestellt. Sie folgt den Bewegungen der Person und passt sich automatisch an die Körpergröße an." },
      { en: "Integrated the 3D models of the university building and its surroundings to recreate the real road in front of the campus.", de: "Ich habe die 3D-Modelle von der Hochschule und der Umgebung eingebaut. So sieht die Straße fast wie in der Realität aus." },
      { en: "Designed the score system, in which coins guide users along a safe path across the road and count towards their score.", de: "Ich habe das Punktesystem entwickelt. Münzen zeigen den sicheren Weg über die Straße, und man bekommt für sie Punkte." },
      { en: "Created the story and cutscenes that introduce each level and explain the task to the users before they cross the road.", de: "Ich habe die Geschichte und die kurzen Szenen vor jedem Level gemacht. Sie erklären den Personen, was sie tun sollen." },
      { en: "Worked with the team on body tracking, traffic and virtual pedestrians to make the street scene feel more realistic for users.", de: "Mit dem Team habe ich an Körper-Tracking, Verkehr und virtuellen Fußgängern gearbeitet. So wirkt die Straße realistischer." }
    ],
    tools: "Unity, Meta Quest 3, Meta XR SDK",
    grade: { en: "Grade: 1.0 (the best possible grade in Germany)", de: "Note: 1,0" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/vr-street-crossing"
  },
  {
    when: { en: "Study project, March 2025 to June 2025", de: "Studienprojekt, März 2025 bis Juni 2025" },
    name: { en: "Collapsible core for injection moulding", de: "Faltkern für das Spritzgießen" },
    text: {
      en: "Plastic parts with internal locking edges are difficult to remove from a rigid mould core. As a team, we worked on a square collapsible core that folds inwards after moulding, so that the finished part can be ejected without damage.",
      de: "Manche Kunststoffteile haben innen Kanten. Man kann sie nur schwer von einem normalen Kern nehmen. Wir haben im Team an einem Faltkern gearbeitet. Er wird nach dem Spritzgießen kleiner, und man kann das Teil leicht herausnehmen."
    },
    points: [
      { en: "Presented the core as a 3D CAD assembly with a core pin, four side segments, four sliding guides and a base plate.", de: "Wir haben den Kern als 3D-CAD-Modell gezeigt. Er hat einen Kernstift, vier Seitenteile, vier Führungen und eine Grundplatte." },
      { en: "Defined how far the core must collapse, so that the finished part can be released from the mould without being damaged.", de: "Wir haben festgelegt, wie viel kleiner der Kern werden muss. Nur dann kann man das fertige Teil ohne Schaden herausnehmen." },
      { en: "Explained the mechanism in an animated video that shows how the core folds inwards and then releases the finished part.", de: "Wir haben die Bewegung in einem Video mit Animationen erklärt. Man sieht, wie der Kern kleiner wird und das Teil freigibt." }
    ],
    grade: { en: "Grade: 2.0", de: "Note: 2,0" },
    link: "https://github.com/arunpr-10/portfolio/tree/main/projects/collapsible-core-injection-molding"
  },
  {
    when: { en: "Study project, October 2024 to January 2025", de: "Studienprojekt, Oktober 2024 bis Januar 2025" },
    name: { en: "MEMS microphones", de: "MEMS-Mikrofone" },
    text: {
      en: "MEMS microphones are tiny sound sensors found in phones, headphones and hearing aids. As a team of six, we compared the two main types, capacitive and piezoelectric, and examined how they can be improved.",
      de: "MEMS-Mikrofone sind sehr kleine Mikrofone. Man findet sie zum Beispiel in Handys und Kopfhörern. Wir haben in einem Team von sechs Studenten zwei Arten verglichen: kapazitive und piezoelektrische Mikrofone."
    },
    points: [
      { en: "Compared capacitive and piezoelectric microphones in terms of their sensitivity, noise, robustness and power consumption.", de: "Wir haben die zwei Arten von Mikrofonen verglichen: Empfindlichkeit, Rauschen, Robustheit und auch den Stromverbrauch." },
      { en: "Reviewed current research on new materials, such as graphene and silicon carbide, that could improve future microphones.", de: "Wir haben aktuelle Forschung zu neuen Materialien gelesen, zum Beispiel zu Graphen und Siliziumkarbid für bessere Mikrofone." },
      { en: "Modelled the bending of a microscopic cantilever beam under sound pressure in MATLAB to visualise how such sensors move.", de: "Mit MATLAB haben wir berechnet, wie sich ein sehr kleiner Balken durch Schall bewegt. So kann man die Bewegung gut sehen." }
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

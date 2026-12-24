// Edit these lists to update the site. Give every text in English (en) and German (de).
// A section stays hidden while its list is empty.
const projects = [
  {
    when: { en: "Study project, October 2025 to January 2026", de: "Studienprojekt, Oktober 2025 bis Januar 2026" },
    name: { en: "Autonomous Navigation System for a Quadruped Robot for Package Transportation", de: "Autonomes Navigationssystem für einen vierbeinigen Roboter zum Transport von Paketen" },
    text: {
      en: "I led a team of six students in developing a navigation system that guides a four-legged robot, the Unitree Go2, across our university campus to deliver mail between buildings. With this system, the robot walked from the post building to its destination while avoiding obstacles.",
      de: "Ich habe ein Team von sechs Studenten geleitet. Wir haben ein Navigationssystem für den Roboter Unitree Go2 entwickelt. Er hat vier Beine und soll auf dem Campus Post von einem Gebäude zum anderen bringen. Der Roboter ist von der Poststelle zum Ziel gelaufen und hat dabei Hindernisse vermieden."
    },
    points: [
      { en: "Planned the route that brings the robot from an open area to the post building.", de: "Ich habe den Weg zur Poststelle geplant." },
      { en: "Developed the obstacle detection and avoidance using ultrasonic sensors.", de: "Ich habe die Erkennung von Hindernissen mit Ultraschallsensoren entwickelt." },
      { en: "Tested the robot and refined its heading correction so that it walks straight and smoothly.", de: "Ich habe den Roboter getestet und die Steuerung verbessert. Jetzt läuft er gerade." },
      { en: "Worked with the team on GPS navigation, orientation control and the web interface.", de: "Mit dem Team habe ich an der GPS-Navigation, der Orientierung und der Webseite für die Steuerung gearbeitet." }
    ],
    tools: "Unitree Go2, ESP32, Arduino (C++), GPS, IMU",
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
      { en: "Set up the VR development environment for the Meta Quest 3 in Unity.", de: "Ich habe Unity für die VR-Brille Meta Quest 3 eingerichtet." },
      { en: "Configured the 3D camera so that the view follows the user's movements and adapts to their height.", de: "Ich habe die 3D-Kamera eingestellt. Sie folgt den Bewegungen und passt sich an die Körpergröße an." },
      { en: "Integrated the model of the university building and its surroundings.", de: "Ich habe das Modell der Hochschule und die Gebäude in der Nähe eingebaut." },
      { en: "Designed the score system, in which coins guide users along a safe path.", de: "Ich habe das Punktesystem gemacht. Münzen zeigen den richtigen Weg." },
      { en: "Created the story and cutscenes that introduce each level.", de: "Ich habe die Geschichte und die Szenen vor jedem Level gemacht." },
      { en: "Worked with the team on body tracking, traffic and virtual pedestrians.", de: "Mit dem Team habe ich an Körper-Tracking, Verkehr und virtuellen Fußgängern gearbeitet." }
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
      { en: "Presented the core as a 3D CAD assembly with a core pin, four side segments, four sliding guides and a base plate.", de: "Wir haben den Kern als 3D-CAD-Modell mit allen Teilen gezeigt." },
      { en: "Defined how far the core must collapse to release the part.", de: "Wir haben festgelegt, wie viel kleiner der Kern werden muss." },
      { en: "Explained the movement of the core and the ejection of the part in an animated video.", de: "In einem Video mit Animationen haben wir die Bewegung erklärt." }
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
      { en: "Compared both types in terms of sensitivity, noise, robustness and power consumption.", de: "Wir haben Empfindlichkeit, Rauschen, Robustheit und Stromverbrauch verglichen." },
      { en: "Reviewed current research on new materials, designs and applications.", de: "Wir haben neue Materialien, Designs und Anwendungen recherchiert." },
      { en: "Modelled the bending of a microscopic cantilever beam under sound pressure in MATLAB.", de: "Mit MATLAB haben wir berechnet, wie sich ein kleiner Balken durch Schall bewegt." }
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
  // { en: "Skill name", de: "Name der Fähigkeit" },
];

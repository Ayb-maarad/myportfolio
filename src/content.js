export const jobs = [
  [
    "Juin à septembre 2026",
    "ARTEM5",
    "Paris",
    "Stage développeur full stack",
    "Développement et amélioration de l’application web et mobile Socializus.",
    {
      missions: [
        "Correction de bugs sur les versions web (React) et mobile (React Native) de l’application.",
        "Développement de nouvelles fonctionnalités, du front à l’API NestJS, avec leur documentation technique.",
        "Participation au diagnostic d’incidents techniques avec l’équipe.",
      ],
      technologies: ["React", "React Native", "Redux", "NestJS", "MongoDB"],
    },
  ],
  [
    "Fév. – Août 2025",
    "FORVIA",
    "Maroc",
    "Ingénieur qualité",
    "Amélioration continue d’une ligne de production, création d’outils d’analyse de données et automatisation des rapports qualité.",
  ],
  [
    "Fév. – Juin 2024",
    "OCP",
    "Maroc",
    "Stage de fin d’études",
    "Développement et simulation d’une solution de conduite à distance pour les engins lourds Caterpillar D11T.",
  ],
  [
    "Juil. – Sept. 2023",
    "ONEE",
    "Maroc",
    "Stage ingénieur",
    "Suivi des consommations d’eau et d’électricité à partir de compteurs intelligents.",
  ],
  [
    "Juil. – Août 2022",
    "FPM",
    "Maroc",
    "Stage d’initiation",
    "Découverte de la maintenance industrielle.",
  ],
];
export const education = [
  [
    "Depuis sept. 2026",
    "Epitech",
    "Lille",
    "Master 2 – Architecte des systèmes d’information",
  ],
  [
    "Oct. 2025 – Juil. 2026",
    "Epitech",
    "Lille",
    "Master 1 – Architecte des systèmes d’information",
  ],
  [
    "2021 – 2024",
    "ENSA",
    "Maroc",
    "Diplôme d’ingénieur en électronique et systèmes embarqués",
  ],
  ["2019 – 2021", "ENSA", "Maroc", "Cycle préparatoire intégré"],
];
export const cvProjects = [
  [
    "Time Manager",
    "Application web de pointage pour suivre le temps de travail.",
    "React · Java Spring Boot · PostgreSQL · Docker · CI · Git · Figma",
  ],
  [
    "Personal Budget Tracker",
    "Application de suivi du budget personnel.",
    "Express.js · PostgreSQL · Docker · Nginx",
  ],
  [
    "Infrastructure hybride sécurisée",
    "Projet d’infrastructure hybride avec accès distant par VPN et serveur bastion.",
    "Proxmox · Ansible · pfSense · OpenVPN · Linux",
  ],
  [
    "VIROLOGY",
    "Outil de simulation d’intrusion dans des environnements Linux et Windows.",
    "Python · PowerShell · Kali Linux · Wireshark · MITRE ATT&CK",
  ],
];
export const projects = [
  {
    title: "SafeRoute",
    desc: "J’ai participé à ce projet humanitaire en équipe à Epitech. Sur une carte interactive, les civils peuvent signaler des dangers et repérer les points d’aide. Les ONG vérifient les signalements et diffusent des alertes.",
    tech: "React · TypeScript · PWA · Node.js · Prisma · PostgreSQL · Docker",
    theme: "map",
    techniques:
      "Géolocalisation et regroupement des signalements, gestion des droits par rôle et suivi des étapes de validation des alertes.",
  },
  {
    title: "Flu Predictor",
    desc: "Lors d’un hackathon, notre équipe a conçu un prototype pour aider les pharmacies à anticiper la demande en vaccins antigrippaux et à ajuster leurs stocks. J’ai contribué aux scripts Python de prévision et de visualisation des données.",
    tech: "Python · scikit-learn · React · TypeScript · SQLite · PostgreSQL · Docker",
    theme: "forecast",
    badge: "Hackathon",
    techniques:
      "Nettoyage des données, encodage des catégories et séparation des jeux d’entraînement et de test. Régression par forêt aléatoire et mesure de l’erreur de prévision.",
  },
  {
    title: "Time Manager",
    desc: "Les employés pointent leur arrivée et leur départ. Les responsables suivent les heures travaillées, les présences et les retards de leur équipe. J’ai contribué au tableau de bord des responsables, aux graphiques interactifs et à l’intégration de l’authentification JWT dans React.",
    tech: "React · Recharts · Java Spring Boot · PostgreSQL · Docker · GitHub Actions",
    theme: "clock",
    techniques:
      "Contrôle des accès par rôle, calcul des indicateurs de présence par période et visualisation des heures travaillées. Exécution automatique des tests avec GitHub Actions.",
  },
  {
    title: "Personal Budget Tracker",
    desc: "L’utilisateur répartit son budget entre des enveloppes personnalisées, par exemple pour les courses ou les loisirs. Chaque dépense réduit le solde de l’enveloppe choisie et apparaît dans l’historique des transactions. Deux microservices distincts gèrent l’authentification et le budget.",
    tech: "React · TypeScript · Node.js · Express.js · PostgreSQL · Docker · Nginx",
    theme: "budget",
    techniques:
      "Routage des requêtes entre microservices, authentification par jetons JWT et modélisation des relations entre enveloppes et transactions.",
  },
  {
    title: "Infrastructure hybride sécurisée",
    desc: "Notre équipe a déployé une infrastructure sur deux centres de données, avec accès distant par VPN et centralisation des journaux dans ELK. J’ai automatisé la configuration des services DNS et DHCP sur pfSense avec Ansible et corrigé la résolution des noms entre les deux sites.",
    tech: "Proxmox · Ansible · pfSense · OpenVPN · Linux · NetBox · ELK",
    theme: "network",
    techniques:
      "Automatisation des déploiements avec Ansible, résolution DNS entre sites et analyse centralisée des événements des machines virtuelles.",
  },
  {
    title: "VIROLOGY",
    desc: "Ce projet d’équipe consiste à simuler une intrusion sur une machine virtuelle Windows en laboratoire pour mesurer le délai de détection et de réaction d’un centre opérationnel de sécurité (SOC).",
    tech: "Python · PowerShell · Kali Linux · Wireshark · OpenSSL · MITRE ATT&CK",
    theme: "code",
    techniques:
      "Analyse des journaux avec Get-WinEvent, identification des mécanismes de persistance, analyse du trafic HTTP et DNS, échange de clés RSA et chiffrement AES. Documentation des techniques avec MITRE ATT&CK.",
  },
];
export const skills = [
  [
    "Front-end",
    "React, React Native, Redux, TypeScript, JavaScript, HTML, CSS, Tailwind CSS",
  ],
  [
    "Back-end",
    "Node.js, NestJS, Express.js, Java, Spring Boot, Python, API REST, JWT",
  ],
  ["Données", "PostgreSQL, MongoDB, SQL, statistiques et analyse de données"],
  [
    "DevOps",
    "Docker, Docker Compose, Git, CI, Linux, Nginx, notions de Kubernetes et Helm",
  ],
  [
    "Réseaux et sécurité",
    "TCP/IP, HTTP, DNS, VPN, notions de cryptographie et de sécurité applicative (OWASP)",
  ],
  ["Méthodes", "Agile, cycle en V, UML et SysML"],
];
export const email = "ayoub.maarad@epitech.eu";
export const github = "https://github.com/Ayb-maarad";

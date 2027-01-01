import checkers from '../assets/checkers_checker.png';
import airQuality from '../assets/airquality.png';
import groupChat from '../assets/groupchat.jpeg';
import formula from '../assets/formulapage.png';
import steam from '../assets/steampicker.png';
import compiler from '../assets/compiler.png';
import visualizer from '../assets/algovisu.png';
import linkedin from '../assets/linkedin.svg';
import github from '../assets/github.svg';
import instagram from '../assets/instagram.svg';

export const greeting = "Hello! I'm Eli.";

export const bio = [
  "I'm a Computer Science student at Cal State Fullerton with a concentration in Cybersecurity and an interest in Fullstack Development, Agentic AI, and Embedded Systems. Most recently, I was a Software Engineering Intern on Ingram Micro's Agentic AI team, where I built full-stack tools and security guardrails for LLM systems. I'm also CompTIA Security+ certified, and I currently lead a capstone team sponsored by Raytheon Applied Signal Technology.",
  "My passion for Computer Science comes from building things. There's nothing more satisfying than watching a concept evolve from lines of code in an editor to a fully functional application that solves a real problem. In terms of Full-Stack Development, I'm particularly interested in the intersection of back-end performance and intuitive user experience (UX). I treat software development as a craft, committed to writing clean, maintainable code and delivering polished products that are both technically sophisticated and genuinely pleasant for the end-user to interact with.",
];

export const pages = [
  { to: '/', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export const socials = [
  { href: 'https://www.linkedin.com/in/eli-thomas/', src: linkedin, alt: 'LinkedIn' },
  { href: 'https://github.com/eliThomass', src: github, alt: 'GitHub' },
  { href: 'https://www.instagram.com/eli_thomas222/', src: instagram, alt: 'Instagram' },
];

export const skills = [
  { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C/C++', 'SQL', 'Assembly', 'HTML/CSS'] },
  { name: 'Frontend', items: ['React.js', 'State Management', 'Material UI', 'Vite', 'Responsive Design', 'UI/UX'] },
  { name: 'Backend', items: ['FastAPI', 'Django', 'RESTful APIs', 'SQLAlchemy', 'WebSockets', 'JWT'] },
  { name: 'AI & Security', items: ['Google ADK', 'NeMo Guardrails', 'Model Context Protocol', 'LLM Evals', 'RBAC', 'Security+'] },
  { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'Neo4j', 'Supabase', 'ER Diagrams', 'DB Modeling'] },
  { name: 'Embedded Systems', items: ['Microcontrollers', 'Firmware Development', 'Circuitry'] },
  { name: 'Tools', items: ['Git/GitHub', 'Linux/Unix', 'Docker', 'Google Cloud', 'Datadog', 'Jira', 'pytest', 'VS Code'] },
  { name: 'Methodology', items: ['Agile/Scrum', 'Problem Solving', 'Clean Code Principles', 'Debugging & Testing'] },
];

// Newest start date first. A project without an image gets the signal diagram.
export const projects = [
  {
    title: 'Distributed Signal Capture for Multi-Node Analysis',
    date: 'Sept. 2026 – Present',
    sponsor: 'Raytheon Applied Signal Technology',
    stack: 'C++, ESP32, FastAPI, PostgreSQL, Angular, Wi-Fi/BLE',
    points: [
      'Lead a 5-person capstone team building a system that detects and locates nearby recording devices (Meta smart glasses, Ring, body, and hidden cameras) from passively captured Wi-Fi and Bluetooth signal metadata.',
      'Designing ESP32 capture nodes and a FastAPI backend for device fingerprinting, RSSI-based location estimates, and detecting whether a device is actively recording.',
      "Run the team's Agile process across four 2-week sprints with scoped user stories and PR review.",
    ],
  },
  {
    title: 'Checkers Minimax Engine',
    date: 'May 2026',
    stack: 'C++, Python, Pygame, Minimax AI',
    image: checkers,
    imageSize: [2414, 1574],
    points: [
      'Developed a hybrid Checkers AI engine bridging an interactive Python/Pygame frontend with a highly optimized C++ backend via a Foreign Function Interface.',
      'Implemented the Minimax algorithm with Alpha-Beta pruning and move-ordering heuristics to efficiently mitigate exponential game-tree time complexity.',
      'Expanded the real-time evaluation horizon to 12 plies, calculating optimal strategic moves in under 5 seconds to consistently defeat human players.',
    ],
  },
  {
    title: 'Air Quality Monitoring System',
    date: 'Jan. 2026',
    stack: 'C++, ESP32, Django, MySQL, React',
    image: airQuality,
    imageSize: [3384, 1496],
    points: [
      'Developed an end-to-end IoT system using an ESP32 and BME680 sensor to monitor VOCs, CO2 equivalents, temperature, and humidity in real-time.',
      'Built a Django backend with a MySQL database to ingest and store sensor data via authenticated HTTP POST requests at 15-minute intervals.',
      'Designed a responsive React dashboard to visualize environmental trends and historical data, deployed on a Linux home server for 24/7 monitoring.',
    ],
  },
  {
    title: 'Steam Game & Achievement Tracker',
    date: 'Nov. 2025',
    stack: 'Python, React.js, FastAPI, PostgreSQL, Steam API',
    image: steam,
    imageSize: [2348, 1394],
    points: [
      'Engineered a full-stack application utilizing the Steam Web API to track real-time user statistics, game libraries, and rare achievement data.',
      'Architected a relational database schema in PostgreSQL using Supabase to cache user data, significantly reducing API latency and optimizing performance for repeat queries.',
      'Collaborated in an Agile/Scrum environment as part of a 4-person team, managing the development lifecycle through Git and bi-weekly sprint reviews.',
    ],
  },
  {
    title: 'Rat25F Programming Language',
    date: 'Nov. 2025',
    stack: 'C++',
    image: compiler,
    imageSize: [1104, 568],
    points: [
      'Developed a multi-pass compiler for the Rat25F imperative language from formal specifications (CPSC 323).',
      "Implemented a lexical analyzer to parse source code into tokens and a recursive-descent parser to validate the program's structure against a formal BNF grammar.",
      'Integrated a semantic analyzer to enforce static rules, including type-checking and variable-declaration-before-use, to produce an executable file.',
    ],
  },
  {
    title: 'Algorithm Visualizer',
    date: 'Nov. 2025',
    stack: 'React.js, JavaScript, HTML, CSS',
    image: visualizer,
    imageSize: [1760, 1046],
    points: [
      'Developed an interactive frontend application allowing users to visualize pathfinding algorithms like Breadth-First Search (BFS) and Depth-First Search (DFS), as well as sorting algorithms including Bubble Sort and Insertion Sort.',
      'Implemented interactive maze editing features, enabling users to dynamically build obstacles and observe real-time algorithmic responses and pathfinding logic.',
      'Focused on creating an intuitive UI/UX to make complex computer science concepts visually accessible and engaging.',
    ],
  },
  {
    title: 'Formula SAE Club Website',
    date: 'Oct. 2025 – May 2026',
    stack: 'React.js, Vite, Vercel, CSS',
    image: formula,
    imageSize: [1897, 903],
    points: [
      'Designed and engineered the official team website, migrating from static HTML to a scalable React.js SPA to improve maintainability and achieve a 95+ Lighthouse performance score.',
      'Implemented React Router and React Helmet for seamless navigation and SEO, while establishing a CI/CD pipeline via Vercel for automated, zero-downtime deployments.',
      "Created a responsive, mobile-first UI that showcases engineering projects to prospective sponsors, directly supporting the team's recruitment and fundraising initiatives.",
    ],
  },
  {
    title: 'Group Chat Web Application',
    date: 'Sept. 2025',
    stack: 'Python, JavaScript, FastAPI, PostgreSQL, React.js, WebSockets',
    image: groupChat,
    imageSize: [1280, 720],
    points: [
      'Built a full-stack messaging platform with JWT-secured authentication, group chats, invitations, and user management.',
      'Designed a PostgreSQL schema (accounts, chats, messages, invites) with SQLAlchemy ORM to ensure persistence, relational integrity, and data validation.',
      'Integrated a React frontend and implemented WebSockets for real-time chat messaging, enabling live updates across multiple clients.',
    ],
  },
];

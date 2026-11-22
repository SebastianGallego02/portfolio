import type { TimelineEntry } from "@/types";

// Source: updated CV. Most recent first.
export const experienceEntries: TimelineEntry[] = [
  {
    dateRange: { en: "Jan 2026 – Present", es: "Ene 2026 – Actualidad" },
    title: {
      en: "Fullstack Developer — ERP Development",
      es: "Desarrollador Fullstack — Desarrollo de ERP",
    },
    organization: { en: "Freelance · Remote", es: "Freelance · Remoto" },
    highlights: {
      en: [
        "Architect and develop an Enterprise Resource Planning (ERP) system using React and Java with Spring Boot to streamline core business operations.",
        "Develop customer management and sales modules to support core business workflows.",
        "Build reporting modules to organize and present business data for operational analysis and decision-making.",
      ],
      es: [
        "Diseño la arquitectura y desarrollo un sistema de planificación de recursos empresariales (ERP) con React y Java con Spring Boot para optimizar las operaciones principales del negocio.",
        "Desarrollo los módulos de gestión de clientes y ventas que dan soporte a los flujos de trabajo principales.",
        "Construyo módulos de reportes que organizan y presentan los datos del negocio para el análisis operativo y la toma de decisiones.",
      ],
    },
  },
  {
    dateRange: { en: "Jan 2025 – Jan 2026", es: "Ene 2025 – Ene 2026" },
    title: { en: "Software Developer", es: "Desarrollador de Software" },
    organization: { en: "Birdyback · Freelance · Remote", es: "Birdyback · Freelance · Remoto" },
    highlights: {
      en: [
        "Developed cross-platform mobile interfaces using React Native and Expo, managing application state with Redux.",
        "Designed and implemented modular RESTful APIs, integrating AWS S3 for media storage and MongoDB for data persistence within a microservices-based architecture.",
        "Containerized and deployed applications using Docker on Linode and AWS EC2, supporting service reliability and availability.",
        "Applied SOLID principles and modular design practices to improve code organization and maintainability.",
      ],
      es: [
        "Desarrollé interfaces móviles multiplataforma con React Native y Expo, gestionando el estado de la aplicación con Redux.",
        "Diseñé e implementé APIs RESTful modulares, integrando AWS S3 para el almacenamiento de archivos multimedia y MongoDB para la persistencia de datos en una arquitectura de microservicios.",
        "Contenericé y desplegué aplicaciones con Docker en Linode y AWS EC2, contribuyendo a la fiabilidad y disponibilidad del servicio.",
        "Apliqué los principios SOLID y prácticas de diseño modular para mejorar la organización y la mantenibilidad del código.",
      ],
    },
  },
  {
    dateRange: { en: "May 2024 – Dec 2024", es: "May 2024 – Dic 2024" },
    title: { en: "Configuration Analyst", es: "Analista de Configuración" },
    organization: { en: "Datasoft Ingeniería Ltda", es: "Datasoft Ingeniería Ltda" },
    highlights: {
      en: [
        "Developed and optimized PostgreSQL queries, triggers, stored procedures, and functions to support database operations.",
        "Developed automated tax-reporting tools using PHP and FPDF, streamlining document generation and administrative workflows for public-sector processes.",
      ],
      es: [
        "Desarrollé y optimicé consultas, triggers, procedimientos almacenados y funciones en PostgreSQL para dar soporte a las operaciones de base de datos.",
        "Desarrollé herramientas automatizadas de reportes tributarios con PHP y FPDF, agilizando la generación de documentos y los flujos administrativos de procesos del sector público.",
      ],
    },
  },
  {
    dateRange: { en: "Dec 2023 – May 2024", es: "Dic 2023 – May 2024" },
    title: { en: "Backend Developer", es: "Desarrollador Backend" },
    organization: { en: "Freelance (Fiverr) · Remote", es: "Freelance (Fiverr) · Remoto" },
    highlights: {
      en: [
        "Developed RESTful APIs using Java and Spring Boot, applying clean architecture principles and integrating relational and NoSQL data persistence with JPA/Hibernate and MongoDB.",
        "Automated background database maintenance and email notifications using Azure Functions, and deployed backend services to Azure App Service with CI/CD integration.",
      ],
      es: [
        "Desarrollé APIs RESTful con Java y Spring Boot, aplicando principios de arquitectura limpia e integrando persistencia relacional y NoSQL con JPA/Hibernate y MongoDB.",
        "Automaticé el mantenimiento de bases de datos en segundo plano y las notificaciones por correo con Azure Functions, y desplegué servicios backend en Azure App Service con integración de CI/CD.",
      ],
    },
  },
  {
    dateRange: { en: "May 2023 – Dec 2023", es: "May 2023 – Dic 2023" },
    title: { en: "Fullstack Developer", es: "Desarrollador Fullstack" },
    organization: { en: "Panaltek · Remote", es: "Panaltek · Remoto" },
    highlights: {
      en: [
        "Architected an enterprise platform using the MERN stack (MongoDB, ExpressJS, ReactJS, Node.js).",
        "Designed intuitive mockups in Figma and implemented responsive UI components with Tailwind CSS.",
        "Leveraged AWS Lambda for serverless backend functions to reduce infrastructure costs.",
        "Focused on user experience (UX) to enhance brand communication and service clarity.",
      ],
      es: [
        "Diseñé la arquitectura de una plataforma empresarial con el stack MERN (MongoDB, ExpressJS, ReactJS, Node.js).",
        "Diseñé mockups intuitivos en Figma e implementé componentes de interfaz responsivos con Tailwind CSS.",
        "Utilicé AWS Lambda para funciones de backend serverless, reduciendo los costos de infraestructura.",
        "Me enfoqué en la experiencia de usuario (UX) para mejorar la comunicación de la marca y la claridad de los servicios.",
      ],
    },
  },
];

export const educationEntries: TimelineEntry[] = [
  {
    dateRange: { en: "2020 – Present", es: "2020 – Actualidad" },
    title: {
      en: "Bachelor's Degree in Systems and Computer Engineering",
      es: "Ingeniería de Sistemas y Computación",
    },
    organization: {
      en: "University of Caldas · Manizales, Colombia",
      es: "Universidad de Caldas · Manizales, Colombia",
    },
  },
  {
    dateRange: { en: "2018 – 2019", es: "2018 – 2019" },
    title: {
      en: "Associate Degree in Industrial Control",
      es: "Técnico Profesional en Control Industrial",
    },
    organization: {
      en: "Autonomous University of Manizales (UAM) · Manizales, Colombia",
      es: "Universidad Autónoma de Manizales (UAM) · Manizales, Colombia",
    },
  },
];

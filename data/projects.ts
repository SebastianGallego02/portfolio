import { Bot, Cpu, Dumbbell, NotebookPen, ShoppingBasket, Store } from "lucide-react";
import { same } from "@/i18n/config";
import type { Project } from "@/types";

const GITHUB = "https://github.com/SebastianGallego02";

const TECHNICAL_ASSESSMENT = { en: "Technical assessment", es: "Prueba técnica" };

export const projects: Project[] = [
  {
    slug: "grocery-list",
    title: "Grocery List",
    tagline: {
      en: "Full-stack app with a Clean Architecture .NET API and a React SPA, built test-first.",
      es: "App full-stack con una API .NET en Clean Architecture y una SPA en React, desarrollada con enfoque test-first.",
    },
    description: {
      en: "Private, multi-user grocery list with JWT auth and strict per-user data isolation. ASP.NET Core API on .NET 10 with EF Core and SQL Server, documented with OpenAPI 3.1. Covered by 127 unit tests plus Testcontainers integration tests, with architecture decisions recorded in 8 ADRs and CI that builds, tests and scans dependencies.",
      es: "Lista de compras privada y multiusuario con autenticación JWT y aislamiento estricto de los datos de cada usuario. API en ASP.NET Core sobre .NET 10 con EF Core y SQL Server, documentada con OpenAPI 3.1. Cubierta por 127 pruebas unitarias y pruebas de integración con Testcontainers, con las decisiones de arquitectura registradas en 8 ADRs y un CI que compila, prueba y analiza las dependencias.",
    },
    highlights: {
      en: [
        "127 unit tests + Testcontainers integration tests",
        "8 Architecture Decision Records",
        "OpenAPI 3.1 contract and CI with vulnerability scanning",
      ],
      es: [
        "127 pruebas unitarias + pruebas de integración con Testcontainers",
        "8 registros de decisiones de arquitectura (ADRs)",
        "Contrato OpenAPI 3.1 y CI con análisis de vulnerabilidades",
      ],
    },
    stack: [".NET 10", "C#", "EF Core", "SQL Server", "React 19", "TypeScript", "Docker"],
    category: same("Full-stack · Clean Architecture"),
    icon: ShoppingBasket,
    links: {
      code: `${GITHUB}/grocery-list-app`,
      docs: `${GITHUB}/grocery-list-app/tree/master/docs`,
    },
    image: {
      src: "/images/grocery-list.png",
      alt: {
        en: "Grocery List app showing a shopping list with items to buy, items in the basket and a progress bar",
        es: "App Grocery List mostrando una lista de compras con productos por comprar, productos en la canasta y una barra de progreso",
      },
    },
    featured: true,
  },
  {
    slug: "ai-sales-assistant",
    title: "AI Sales Assistant",
    tagline: {
      en: "LLM agent that answers product questions and converts prices using live tools.",
      es: "Agente LLM que responde preguntas sobre productos y convierte precios usando herramientas en tiempo real.",
    },
    description: {
      en: "Conversational assistant that uses OpenAI function calling in a multi-turn loop to search a product catalog and convert currencies with live exchange rates, without letting the model invent rates. NestJS backend following DDD and hexagonal architecture, with a React chat UI that renders Markdown, all shipped with Docker Compose.",
      es: "Asistente conversacional que usa function calling de OpenAI en un bucle de varios turnos para buscar en un catálogo de productos y convertir divisas con tasas de cambio reales, sin dejar que el modelo invente las tasas. Backend en NestJS con DDD y arquitectura hexagonal, e interfaz de chat en React que renderiza Markdown, todo desplegado con Docker Compose.",
    },
    highlights: {
      en: [
        "Multi-turn OpenAI function-calling loop",
        "Hexagonal architecture with swappable adapters",
        "Swagger docs and Docker Compose with Nginx",
      ],
      es: [
        "Bucle de function calling de OpenAI en varios turnos",
        "Arquitectura hexagonal con adaptadores intercambiables",
        "Documentación con Swagger y Docker Compose con Nginx",
      ],
    },
    stack: ["NestJS", "OpenAI", "TypeScript", "React 19", "Tailwind", "Docker"],
    context: TECHNICAL_ASSESSMENT,
    category: { en: "AI · Tool calling", es: "IA · Tool calling" },
    icon: Bot,
    links: { code: `${GITHUB}/Chatbot` },
    image: {
      src: "/images/ai-sales-assistant.png",
      alt: {
        en: "AI Sales Assistant chat answering a request for iPhones with prices and descriptions from the catalog",
        es: "Chat del AI Sales Assistant respondiendo una consulta sobre iPhones con precios y descripciones del catálogo",
      },
    },
    featured: true,
  },
  {
    slug: "affiliates-engine",
    title: "Affiliate & Commission Engine",
    tagline: {
      en: "Shopify app that attributes affiliate sales and bills usage-based fees automatically.",
      es: "App de Shopify que atribuye ventas de afiliados y cobra tarifas por uso de forma automática.",
    },
    description: {
      en: "Embedded Shopify app that tracks referral conversions through a Web Pixel and charges a 5% usage fee per attributed order. Designed for reliability: idempotent ingestion keyed on order ID, a save-first/charge-later flow that enables nightly reconciliation, and cached billing IDs to cut Admin API calls.",
      es: "App embebida de Shopify que rastrea conversiones referidas mediante un Web Pixel y cobra una tarifa de uso del 5 % por cada orden atribuida. Diseñada para ser fiable: ingesta idempotente basada en el ID de la orden, un flujo de «guardar primero, cobrar después» que permite la reconciliación nocturna e IDs de facturación en caché para reducir las llamadas a la Admin API.",
    },
    highlights: {
      en: [
        "Idempotent order ingestion via unique constraints",
        "Save-first, charge-later billing with a reconciliation path",
        "Cached billing IDs to save Admin API quota",
      ],
      es: [
        "Ingesta de órdenes idempotente mediante restricciones de unicidad",
        "Facturación «guardar primero, cobrar después» con ruta de reconciliación",
        "IDs de facturación en caché para ahorrar cuota de la Admin API",
      ],
    },
    stack: ["React Router", "TypeScript", "Shopify Polaris", "GraphQL", "Prisma", "Docker"],
    context: TECHNICAL_ASSESSMENT,
    category: { en: "E-commerce · Billing", es: "E-commerce · Facturación" },
    icon: Store,
    links: { code: `${GITHUB}/Affiliates-engine` },
    featured: true,
  },
  {
    slug: "pulso",
    title: "Pulso",
    tagline: {
      en: "Installable, offline-first PWA to plan gym routines, train them and track progress.",
      es: "PWA instalable y offline-first para planificar rutinas de gimnasio, entrenarlas y seguir el progreso.",
    },
    description: {
      en: "Mobile-first workout app: start from ready-made programs (Full Body, Upper/Lower, Push Pull Legs, Arnold Split) or build your own routines, train them with a timer and set tracking, and review weekly stats and personal records. Built with Vue 3, strict TypeScript and Vuetify, with light/dark themes, English/Spanish, and persistence behind the Repository pattern so a backend can be plugged in without touching the UI.",
      es: "App de entrenamiento mobile-first: parte de programas listos (Full Body, Upper/Lower, Push Pull Legs, Arnold Split) o crea tus propias rutinas, entrénalas con cronómetro y marcado de series, y revisa las estadísticas semanales y tus récords personales. Hecha con Vue 3, TypeScript estricto y Vuetify, con tema claro/oscuro, español/inglés y persistencia detrás del patrón Repository para conectar un backend sin tocar la interfaz.",
    },
    stack: ["Vue 3", "TypeScript", "Vuetify", "Vue Router", "Vitest", "PWA"],
    category: { en: "Mobile · PWA", es: "Móvil · PWA" },
    icon: Dumbbell,
    links: {
      code: `${GITHUB}/pulso`,
      demo: "https://pulso-workout.netlify.app/",
    },
    image: {
      src: "/images/pulso.png",
      alt: {
        en: "Three Pulso screens: the home screen with training programs, a workout in progress with completed sets, and a routine's detail with duration, sets and volume",
        es: "Tres pantallas de Pulso: el inicio con los programas de entrenamiento, un entrenamiento en curso con series completadas y el detalle de una rutina con duración, series y volumen",
      },
    },
    featured: false,
  },
  {
    slug: "computer-simulator",
    title: "Computer Simulator",
    tagline: {
      en: "Interactive, step-by-step view of how a CPU executes instructions.",
      es: "Visualización interactiva, paso a paso, de cómo una CPU ejecuta instrucciones.",
    },
    description: {
      en: "Educational simulator that models a computer at a low level — ALU, control unit, register bank, MAR/MBR, system bus, main memory, interrupts and I/O — and lets you follow each instruction through the machine.",
      es: "Simulador educativo que modela un computador a bajo nivel —ALU, unidad de control, banco de registros, MAR/MBR, bus del sistema, memoria principal, interrupciones y E/S— y permite seguir cada instrucción a través de la máquina.",
    },
    stack: ["React 19", "TypeScript", "Vite", "Tailwind"],
    category: { en: "Education · Simulation", es: "Educación · Simulación" },
    icon: Cpu,
    links: {
      code: `${GITHUB}/computer_simulator`,
      demo: "https://computersimulator.netlify.app/",
    },
    image: {
      src: "/images/computer-simulator.png",
      alt: {
        en: "Computer Simulator showing the CPU registers, memory and control panel",
        es: "Computer Simulator mostrando los registros de la CPU, la memoria y el panel de control",
      },
    },
    featured: false,
  },
  {
    slug: "notes-app",
    title: "Notes App",
    tagline: {
      en: "Full-stack notes manager with categories.",
      es: "Gestor de notas full-stack con categorías.",
    },
    description: {
      en: "Notes application with categories, backed by a NestJS REST API with TypeORM and PostgreSQL and a React + Material UI frontend, containerized with Docker Compose.",
      es: "Aplicación de notas con categorías, respaldada por una API REST en NestJS con TypeORM y PostgreSQL y un frontend en React + Material UI, contenerizada con Docker Compose.",
    },
    stack: ["NestJS", "TypeORM", "PostgreSQL", "React", "Material UI", "Docker"],
    category: same("Full-stack · CRUD"),
    icon: NotebookPen,
    links: { code: `${GITHUB}/Notes_app` },
    image: {
      src: "/images/notes-app.png",
      alt: {
        en: "Notes App interface listing notes and categories",
        es: "Interfaz de Notes App con la lista de notas y categorías",
      },
    },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

import type { Dictionary } from "./en";

// Typed against the English dictionary: a missing or misspelled key fails the build.
export const es: Dictionary = {
  meta: {
    title: "Sebastian Gallego Loaiza — Desarrollador de Software Fullstack",
  },
  language: {
    groupLabel: "Idioma",
  },
  nav: {
    mainLabel: "Principal",
    homeLabel: "Sebastian Gallego Loaiza — inicio",
    brand: "PORTAFOLIO",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    sections: {
      about: "Sobre mí",
      projects: "Proyectos",
      skills: "Habilidades",
      experience: "Experiencia",
      contact: "Contacto",
    },
  },
  common: {
    backToMenu: "Volver al menú",
  },
  hero: {
    role: "Desarrollador de Software Fullstack",
    tagline:
      "Construyo aplicaciones web y móviles fiables de principio a fin: desde APIs probadas y bien documentadas hasta interfaces accesibles.",
    menuLabel: "Secciones",
    menu: {
      projects: "Ver proyectos",
      about: "Sobre mí",
      skills: "Mis habilidades",
      experience: "Experiencia",
      contact: "Contáctame",
    },
  },
  about: {
    title: { pre: "Sobre ", accent: "mí" },
    photoAlt: "Retrato de Sebastian Gallego Loaiza",
    paragraphs: [
      "Desarrollador de Software Fullstack con experiencia construyendo aplicaciones web y móviles con React, React Native, Next.js, Node.js, Java y Spring Boot. Especializado en el desarrollo de APIs RESTful, arquitectura modular, bases de datos relacionales y NoSQL, y despliegue en la nube con AWS y Azure.",
      "Experiencia con Docker, flujos de CI/CD, optimización de bases de datos y principios de diseño de software. Enfocado en construir aplicaciones mantenibles y entregar soluciones fiables tanto en el frontend como en el backend.",
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Inglés", level: "Competencia profesional (C1 / B2)" },
      { name: "Español", level: "Nativo" },
    ],
    features: [
      {
        title: "Desarrollo Fullstack",
        description: "Aplicaciones web y móviles, desde los servicios de backend hasta las interfaces",
      },
      {
        title: "APIs y arquitectura",
        description: "APIs RESTful con arquitectura modular y limpia, guiadas por los principios SOLID",
      },
      {
        title: "Cloud y DevOps",
        description: "Despliegue con Docker y CI/CD en AWS, Azure y Linode",
      },
    ],
  },
  projects: {
    title: { pre: "Proyectos ", accent: "destacados" },
    subtitle:
      "Trabajo seleccionado con código público: decisiones de arquitectura, pruebas y documentación incluidas.",
    moreTitle: { pre: "Más ", accent: "proyectos" },
    stackLabel: "Tecnologías",
    links: { code: "Código", demo: "Demo en vivo", docs: "Documentación" },
    linkLabels: {
      code: (title: string) => `Código fuente de ${title} en GitHub`,
      demo: (title: string) => `Demo en vivo de ${title}`,
      docs: (title: string) => `Documentación de ${title}`,
    },
  },
  caseStudy: {
    label: "Caso de estudio",
    read: "Ver caso de estudio",
    readLabel: (title: string) => `Ver el caso de estudio de ${title}`,
    back: "Todos los proyectos",
    atAGlance: "En cifras",
    challenge: "El reto",
    approach: "El enfoque",
    architecture: "Arquitectura",
    flowLabel: (title: string) => `Arquitectura de ${title}, paso a paso`,
    decisions: "Decisiones clave",
    decision: "Decisión",
    tradeoff: "Contrapartida",
    source: "Leer el registro de la decisión",
    quality: "Calidad y pruebas",
    nextSteps: "Próximos pasos",
    next: "Siguiente caso de estudio",
    ctaTitle: "¿Hablamos de este proyecto?",
    ctaText: "Con gusto te explico el código y las decisiones que hay detrás.",
    ctaButton: "Contáctame",
    documentTitle: (title: string) => `${title} — Caso de estudio | Sebastian Gallego Loaiza`,
  },
  skills: {
    title: { pre: "Habilidades ", accent: "técnicas" },
    subtitle: "Tecnologías y herramientas con las que convierto ideas en productos.",
  },
  experience: {
    title: { pre: "Mi ", accent: "trayectoria" },
    experienceHeading: "Experiencia",
    educationHeading: "Formación",
  },
  contact: {
    title: { pre: "Ponte en ", accent: "contacto" },
    subtitle: "¿Tienes un proyecto en mente o solo quieres conversar? ¡Escríbeme!",
    connectTitle: "Conectemos",
    connectText:
      "Siempre estoy abierto a conversar sobre nuevos proyectos, ideas creativas u oportunidades para formar parte de tu visión. Si tienes una pregunta o solo quieres saludar, ¡haré lo posible por responderte pronto!",
    locationLabel: "Ubicación",
    location: "Manizales, Colombia",
    responseLabel: "Tiempo de respuesta",
    response: "Normalmente en menos de 24 horas",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "tu.correo@ejemplo.com",
      message: "Mensaje",
      messagePlaceholder: "Cuéntame sobre tu proyecto...",
      send: "Enviar mensaje",
      sending: "Enviando...",
    },
    toast: {
      successTitle: "¡Mensaje enviado! Te responderé pronto.",
      successDescription: "¡Gracias por escribirme!",
      errorTitle: "No se pudo enviar el mensaje",
      errorDescription: (email: string) =>
        `Inténtalo de nuevo o escríbeme directamente a ${email}`,
      unavailableTitle: "El formulario de contacto no está disponible por ahora",
      unavailableDescription: (email: string) => `Escríbeme directamente a ${email}`,
    },
    footer: {
      builtWith: "Diseñado y desarrollado con",
      inspiredBy: "Inspirado en Hollow Knight",
    },
  },
};

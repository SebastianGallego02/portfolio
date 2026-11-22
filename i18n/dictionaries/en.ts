import type { AccentText } from "@/types";

export const en = {
  meta: {
    title: "Sebastian Gallego Loaiza — Fullstack Software Developer",
  },
  language: {
    groupLabel: "Language",
  },
  nav: {
    mainLabel: "Main",
    homeLabel: "Sebastian Gallego Loaiza — home",
    brand: "PORTFOLIO",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sections: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
  },
  common: {
    backToMenu: "Back to Menu",
  },
  hero: {
    role: "Fullstack Software Developer",
    tagline:
      "Building reliable web and mobile applications end to end — from tested, well-documented APIs to accessible interfaces.",
    menuLabel: "Sections",
    menu: {
      projects: "View Projects",
      about: "About Me",
      skills: "My Skills",
      experience: "Experience",
      contact: "Get In Touch",
    },
  },
  about: {
    title: { pre: "About ", accent: "Me" } as AccentText,
    photoAlt: "Portrait of Sebastian Gallego Loaiza",
    paragraphs: [
      "Fullstack Software Developer experienced in building web and mobile applications using React, React Native, Next.js, Node.js, Java, and Spring Boot. Skilled in RESTful API development, modular architecture, relational and NoSQL databases, and cloud deployment using AWS and Azure.",
      "Experienced in Docker, CI/CD workflows, database optimization, and software design principles. Focused on building maintainable applications and delivering reliable solutions across frontend and backend systems.",
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "English", level: "Professional working proficiency (C1 / B2)" },
      { name: "Spanish", level: "Native" },
    ],
    features: [
      {
        title: "Fullstack Development",
        description: "Web and mobile applications, from backend services to frontend interfaces",
      },
      {
        title: "APIs & Architecture",
        description: "RESTful APIs with modular, clean architecture guided by SOLID principles",
      },
      {
        title: "Cloud & DevOps",
        description: "Deploying with Docker and CI/CD on AWS, Azure and Linode",
      },
    ],
  },
  projects: {
    title: { pre: "Featured ", accent: "Projects" } as AccentText,
    subtitle:
      "Selected work with public source code — architecture decisions, tests and documentation included.",
    moreTitle: { pre: "More ", accent: "Projects" } as AccentText,
    stackLabel: "Tech stack",
    links: { code: "Code", demo: "Live demo", docs: "Docs" },
    linkLabels: {
      code: (title: string) => `${title} source code on GitHub`,
      demo: (title: string) => `${title} live demo`,
      docs: (title: string) => `${title} documentation`,
    },
  },
  caseStudy: {
    label: "Case study",
    read: "Read case study",
    readLabel: (title: string) => `Read the ${title} case study`,
    back: "All projects",
    atAGlance: "At a glance",
    challenge: "The challenge",
    approach: "The approach",
    architecture: "Architecture",
    flowLabel: (title: string) => `${title} architecture, step by step`,
    decisions: "Key decisions",
    decision: "Decision",
    tradeoff: "Trade-off",
    source: "Read the decision record",
    quality: "Quality and testing",
    nextSteps: "What's next",
    next: "Next case study",
    ctaTitle: "Want to talk about this project?",
    ctaText: "I'm happy to walk you through the code and the decisions behind it.",
    ctaButton: "Get in touch",
    documentTitle: (title: string) => `${title} — Case study | Sebastian Gallego Loaiza`,
  },
  skills: {
    title: { pre: "Skills & ", accent: "Expertise" } as AccentText,
    subtitle: "Technologies and tools I use to bring ideas to life.",
  },
  experience: {
    title: { pre: "My ", accent: "Journey" } as AccentText,
    experienceHeading: "Experience",
    educationHeading: "Education",
  },
  contact: {
    title: { pre: "Get In ", accent: "Touch" } as AccentText,
    subtitle: "Have a project in mind or just want to chat? Feel free to reach out!",
    connectTitle: "Let's Connect",
    connectText:
      "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Whether you have a question or just want to say hi, I'll do my best to get back to you!",
    locationLabel: "Location",
    location: "Manizales, Colombia",
    responseLabel: "Response time",
    response: "Usually within 24 hours",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "your.email@example.com",
      message: "Message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send Message",
      sending: "Sending...",
    },
    toast: {
      successTitle: "Message sent! I'll get back to you soon.",
      successDescription: "Thanks for reaching out!",
      errorTitle: "Failed to send message",
      errorDescription: (email: string) => `Please try again or contact me directly at ${email}`,
      unavailableTitle: "The contact form is temporarily unavailable",
      unavailableDescription: (email: string) => `Please write to me directly at ${email}`,
    },
    footer: {
      builtWith: "Designed & Built with",
      inspiredBy: "Inspired by Hollow Knight",
    },
  },
};

export type Dictionary = typeof en;

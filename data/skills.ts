import { Cloud, Code2, Database, Layout, Server, TestTube, Workflow } from "lucide-react";
import { same } from "@/i18n/config";
import type { SkillCategory } from "@/types";

// Source: "Technical Skills" in the updated CV.
export const skillCategories: SkillCategory[] = [
  {
    name: { en: "Programming Languages", es: "Lenguajes de programación" },
    icon: Code2,
    items: same(["JavaScript", "TypeScript", "Java", "Python", "C#"]),
  },
  {
    name: same("Frontend"),
    icon: Layout,
    items: same(["React", "React Native", "Next.js", "Angular", "Vue.js", "Vuetify", "PWA"]),
  },
  {
    name: same("Backend"),
    icon: Server,
    items: same(["Node.js", "Express.js", "NestJS", "Spring Boot", "FastAPI", ".NET"]),
  },
  {
    name: { en: "Databases", es: "Bases de datos" },
    icon: Database,
    items: same(["PostgreSQL", "MySQL", "Oracle", "MongoDB"]),
  },
  {
    name: { en: "Cloud & DevOps", es: "Cloud y DevOps" },
    icon: Cloud,
    items: same([
      "AWS (EC2, S3, Lambda)",
      "Azure App Service",
      "Docker",
      "Linode",
      "Git",
      "GitHub",
      "CI/CD",
    ]),
  },
  {
    name: { en: "Testing & Tools", es: "Pruebas y herramientas" },
    icon: TestTube,
    items: same(["Jest", "Vitest", "JUnit", "Unittest", "Postman", "Figma"]),
  },
  {
    name: { en: "Software Engineering", es: "Ingeniería de software" },
    icon: Workflow,
    items: {
      en: ["RESTful APIs", "SOLID principles", "Modular architecture", "Clean architecture"],
      es: ["APIs RESTful", "Principios SOLID", "Arquitectura modular", "Arquitectura limpia"],
    },
  },
];

import { PROJECTS } from "./projects";

export type SkillGroupIcon = "server" | "monitor" | "database" | "plug" | "check" | "spark" | "clipboard";

export interface Skill {
  name: string;
  /** Extra spellings used in project stacks (versions are stripped automatically). */
  aliases?: string[];
}

export interface SkillGroup {
  title: string;
  icon: SkillGroupIcon;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Backend",
    icon: "server",
    skills: [
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Spring Security" },
      { name: "JWT" },
      { name: "JPA / Hibernate", aliases: ["JPA"] },
      { name: "API REST" },
      { name: "Node.js" },
      { name: "Express" },
    ],
  },
  {
    title: "Frontend y mobile",
    icon: "monitor",
    skills: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript", aliases: ["HTML/CSS/JS"] },
      { name: "Vite" },
      { name: "Tailwind CSS", aliases: ["Tailwind"] },
      { name: "Angular" },
      { name: "Next.js" },
      { name: "React Native" },
      { name: "Expo" },
    ],
  },
  {
    title: "Bases de datos",
    icon: "database",
    skills: [
      { name: "PostgreSQL", aliases: ["PostgreSQL + pgvector"] },
      { name: "MySQL" },
      { name: "Modelado relacional" },
      { name: "SQL" },
      { name: "Transacciones y concurrencia" },
      { name: "pgvector", aliases: ["PostgreSQL + pgvector"] },
    ],
  },
  {
    title: "Integraciones",
    icon: "plug",
    skills: [
      { name: "Mercado Pago" },
      { name: "WhatsApp (Meta)" },
      { name: "Cloudinary" },
      { name: "SMTP" },
    ],
  },
  {
    title: "Calidad y despliegue",
    icon: "check",
    skills: [
      { name: "JUnit" },
      { name: "Mockito" },
      { name: "Vitest" },
      { name: "Playwright" },
      { name: "GitHub Actions" },
      { name: "Docker" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "Neon" },
      { name: "Git" },
    ],
  },
  {
    title: "IA aplicada",
    icon: "spark",
    skills: [
      { name: "Desarrollo asistido con revisión" },
      { name: "RAG con embeddings", aliases: ["Ollama (bge-m3)"] },
      { name: "Google Gemini" },
    ],
  },
  {
    title: "Metodología",
    icon: "clipboard",
    skills: [
      { name: "Scrum" },
      { name: "Relevamiento y casos de uso" },
      { name: "Documentación técnica" },
    ],
  },
];

const normalize = (s: string) => s.replace(/\s+\d+$/, "").trim().toLowerCase();

/**
 * Projects that actually list this skill in their stack — evidence instead
 * of a self-rated percentage.
 */
export function projectsUsing(skill: Skill): string[] {
  const names = [skill.name, ...(skill.aliases ?? [])].map(normalize);
  return PROJECTS.filter((p) => p.stack.some((t) => names.includes(normalize(t)))).map((p) => p.name);
}

export const SKILL_COUNT = SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0);

export const PROFILE = {
  name: "Felipe Prono",
  fullName: "Felipe Carlos Prono",
  initials: "FP",
  title: "Técnico Superior en Desarrollo de Software",
  role: "Desarrollador Full Stack (Java · React)",
  location: "Santa Fe, Argentina",
  email: "felipeprono@gmail.com",
  summary:
    "Desarrollador full stack recibido de Técnico Superior en Desarrollo de Software. Construyo sistemas web de punta a punta con Java/Spring Boot y React/TypeScript: modelo de datos, API REST, seguridad, integraciones de pago, pruebas automatizadas y despliegue.",
  approach: [
    {
      title: "De punta a punta",
      text: "Modelo de datos, API REST, seguridad, integraciones de pago, pruebas automatizadas y despliegue, sin dejar piezas sueltas.",
    },
    {
      title: "IA dentro de un proceso controlado",
      text: "Trabajo con asistentes de IA con planes aprobados, pruebas y revisión: la herramienta acelera, el criterio sigue siendo mío.",
    },
    {
      title: "Verificado como lo usaría una persona",
      text: "Me enfoco en comprobar que lo que entrego funcione como lo usaría una persona real, no solo que compile.",
    },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Técnico B2 — lectura, escritura y documentación" },
  ],
} as const;

export const LINKS = {
  github: { label: "GitHub", value: "feliprono01", href: "https://github.com/feliprono01" },
  linkedin: { label: "LinkedIn", value: "felipe-prono-5b0886173", href: "https://www.linkedin.com/in/felipe-prono-5b0886173" },
  email: { label: "Email", value: "felipeprono@gmail.com", href: "mailto:felipeprono@gmail.com" },
  cv: { label: "Currículum (PDF)", value: "CV_Felipe_Prono.pdf", href: "/CV_Felipe_Prono.pdf" },
} as const;

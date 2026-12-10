export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  kind: string;
  year: string | null;
  context: string;
  bullets: string[];
  stack: string[];
  demo?: string;
  featured?: boolean;
  metrics?: { value: string; label: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "asistiapp",
    name: "AsistíAPP",
    subtitle: "Venta de entradas con QR y control de ingreso",
    kind: "Plataforma web",
    year: "2026",
    context: "Trabajo final de la carrera · equipo de 4",
    demo: "https://asistiapp-demo.vercel.app",
    featured: true,
    bullets: [
      "Cinco perfiles (comprador sin cuenta, organizador, staff de escáner, vendedor en puerta y administrador), JWT y control de permisos por rol y por dueño del recurso.",
      "Cobro con Mercado Pago (Checkout Pro y OAuth por organizador): webhooks con firma, verificación contra la API, idempotencia, reconciliación y reembolsos.",
      "Control de concurrencia para no sobrevender cupo y para que cada QR sirva una sola vez; auditoría de acciones, métricas y exportación a Excel.",
      "Integración continua con GitHub Actions; demo online en Vercel, Render (Docker) y Neon.",
    ],
    metrics: [
      { value: "616", label: "pruebas de backend" },
      { value: "449", label: "pruebas de frontend" },
      { value: "4", label: "end-to-end (Playwright)" },
      { value: "5", label: "perfiles de usuario" },
    ],
    stack: ["Java 17", "Spring Boot 3", "Spring Security", "JPA", "PostgreSQL", "React 19", "TypeScript", "Vite", "Tailwind", "Mercado Pago", "Cloudinary", "SMTP", "GitHub Actions", "Playwright", "Docker"],
  },
  {
    slug: "psiclinica",
    name: "PsiClínica",
    subtitle: "Historias clínicas psiquiátricas",
    kind: "Sistema de gestión",
    year: "2026",
    context: "Proyecto propio · desplegado en servidor con Docker Compose y HTTPS",
    bullets: [
      "Gestión de pacientes, consultas y evolución del tratamiento, con roles de profesional y administrador.",
      "Datos clínicos cifrados en la base (AES-256-GCM) y auditoría de cambios con cadena de hashes verificable; registro de accesos de lectura.",
      "Consentimiento informado y exportación de la historia clínica a PDF según las leyes 25.326 y 26.529; copias de seguridad programadas.",
    ],
    stack: ["Java 17", "Spring Boot", "Spring Security", "JWT", "MySQL", "React", "Vite", "Docker"],
  },
  {
    slug: "rdam",
    name: "Sistema RDAM",
    subtitle: "Certificados digitales (i2t)",
    kind: "Plataforma web",
    year: null,
    context: "Proyecto para i2t",
    bullets: [
      "Emisión de certificados con autenticación por email, pasarela de pagos, roles de administrador y operador, y panel de gestión.",
      "Despliegue containerizado con Docker.",
    ],
    stack: ["React", "Tailwind", "Spring Boot", "MySQL", "Docker"],
  },
  {
    slug: "dooreats",
    name: "Dooreats",
    subtitle: "Pedidos de almuerzos corporativos",
    kind: "Web + mobile",
    year: null,
    context: "Proyecto Integrador · equipo de 4",
    bullets: [
      "Una sola API REST con autenticación JWT, consumida por una app web y una app mobile, para gestionar los pedidos de almuerzo de una empresa.",
    ],
    stack: ["Spring Boot", "Spring Security", "JWT", "MySQL", "React Native", "HTML/CSS/JS"],
  },
  {
    slug: "asistente-rag",
    name: "Asistente con RAG",
    subtitle: "Concesionaria de autos",
    kind: "IA aplicada",
    year: "2026",
    context: "Proyecto académico · Desarrollo con IA",
    bullets: [
      "Responde sobre financiación, garantía y catálogo a partir de documentos propios: troceado, embeddings, búsqueda vectorial con umbral calibrado y respuesta con un modelo de lenguaje.",
    ],
    stack: ["Node.js", "PostgreSQL + pgvector", "Ollama (bge-m3)", "Google Gemini", "Docker"],
  },
  {
    slug: "agenda-whatsapp",
    name: "Agenda médica",
    subtitle: "Recordatorios por WhatsApp",
    kind: "Web + mobile",
    year: "2026",
    context: "Proyecto propio",
    bullets: [
      "Turnos con estados, roles y recordatorios automáticos por la API de WhatsApp de Meta; app mobile y web.",
    ],
    stack: ["Spring Boot", "MySQL", "JWT", "React Native", "Expo", "WhatsApp (Meta)"],
  },
];

export const OTHER_PROJECTS =
  "Clínica Virtual: gestión de turnos con cuatro roles (Angular 21 + Node.js/Express + MySQL), proyecto académico en equipo.";

export const TOTAL_TESTS = 616 + 449 + 4;

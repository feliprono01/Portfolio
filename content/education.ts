export interface Education {
  title: string;
  institution: string;
  period: string;
  status: "done" | "paused";
  statusLabel: string;
  note?: string;
  progress?: { done: number; total: number };
}

export const EDUCATION: Education[] = [
  {
    title: "Técnico Superior en Desarrollo de Software",
    institution: "Instituto de Estudios Superiores de Santa Fe (IES)",
    period: "2024 — 2026",
    status: "done",
    statusLabel: "Recibido",
    note: "Trabajo final: AsistíAPP (Práctica Profesionalizante II).",
  },
  {
    title: "Tecnicatura Superior en Desarrollo Web y Aplicaciones Móviles",
    institution: "ISPC — Instituto Superior Politécnico de Córdoba",
    period: "2022 — en pausa",
    status: "paused",
    statusLabel: "En pausa",
    progress: { done: 9, total: 14 },
  },
];

export interface Certification {
  title: string;
  institution: string;
  hours: number;
  date: string;
  reference?: string;
  file: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Programador",
    institution: "ISPC / Min. de Educación de Córdoba",
    hours: 364,
    date: "Ago 2023",
    reference: "Cert. 4276/22",
    file: "/certs/programador-ispc.pdf",
  },
  {
    title: "Desarrollador Full Stack Junior",
    institution: "ISPC / Min. de Educación de Córdoba",
    hours: 300,
    date: "Ago 2023",
    reference: "Cert. 4619/22",
    file: "/certs/fullstack-junior-ispc.pdf",
  },
  {
    title: "Programming Essentials in Python",
    institution: "ISPC / Cisco",
    hours: 75,
    date: "Abr 2023",
    file: "/certs/python-essentials-ispc.pdf",
  },
  {
    title: "Desarrollo Web",
    institution: "Coderhouse",
    hours: 38,
    date: "Jul 2023",
    file: "/certs/desarrollo-web-coderhouse.png",
  },
];

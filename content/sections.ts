import type { IconName } from "@/components/xp/Icon";

export type SectionId = "about" | "projects" | "skills" | "education" | "contact";

export interface Section {
  id: SectionId;
  path: string;
  label: string;
  /** Folder name shown in the address bar, e.g. C:\Felipe\Proyectos */
  folder: string;
  icon: IconName;
  hint: string;
}

export const SECTIONS: Section[] = [
  { id: "about", path: "/sobre-mi", label: "Sobre mí", folder: "Sobre mí", icon: "user", hint: "Perfil, enfoque e idiomas" },
  { id: "projects", path: "/proyectos", label: "Proyectos", folder: "Proyectos", icon: "folder", hint: "AsistíAPP, PsiClínica y más" },
  { id: "skills", path: "/habilidades", label: "Habilidades", folder: "Habilidades", icon: "tools", hint: "Stack con evidencia en proyectos" },
  { id: "education", path: "/formacion", label: "Formación", folder: "Formación", icon: "cap", hint: "Título y certificaciones" },
  { id: "contact", path: "/contacto", label: "Contacto", folder: "Contacto", icon: "mail", hint: "Escribime un mensaje" },
];

export function getSection(id: SectionId): Section {
  return SECTIONS.find((s) => s.id === id)!;
}

export function getAdjacent(id: SectionId) {
  const i = SECTIONS.findIndex((s) => s.id === id);
  return { prev: SECTIONS[i - 1] ?? null, next: SECTIONS[i + 1] ?? null };
}

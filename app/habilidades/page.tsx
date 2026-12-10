import type { Metadata } from "next";
import Window from "@/components/xp/Window";
import Icon from "@/components/xp/Icon";
import { SKILL_COUNT, SKILL_GROUPS, projectsUsing } from "@/content/skills";

export const metadata: Metadata = {
  title: "Habilidades",
  description:
    "Stack de Felipe Prono: Java, Spring Boot, Spring Security, React, TypeScript, PostgreSQL, MySQL, Mercado Pago, Docker, Playwright y más, con los proyectos donde se usó cada uno.",
  alternates: { canonical: "/habilidades" },
};

export default function HabilidadesPage() {
  return (
    <Window
      section="skills"
      status={[`${SKILL_COUNT} objetos en ${SKILL_GROUPS.length} grupos`, "Organizado por: categoría"]}
      details={{
        title: "Cómo leer esto",
        body: (
          <p className="m-0">
            Sin porcentajes inventados: debajo de cada tecnología figuran los proyectos donde realmente la usé.
          </p>
        ),
      }}
    >
      <h1 className="m-0 mb-6 font-title text-[26px] text-xp-heading">Habilidades</h1>

      <div className="grid gap-8">
        {SKILL_GROUPS.map((g) => (
          <section key={g.title} aria-labelledby={`g-${g.icon}`}>
            <h2 id={`g-${g.icon}`} className="xp-heading">
              {g.title}
              <span className="font-normal text-xp-muted">({g.skills.length})</span>
            </h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-x-4 gap-y-2 p-0">
              {g.skills.map((s) => {
                const used = projectsUsing(s);
                return (
                  <li key={s.name} className="flex items-start gap-3 rounded-sm p-2 hover:bg-[#eef3fd]">
                    <Icon name={g.icon} size={36} />
                    <span className="min-w-0">
                      <span className="block font-bold">{s.name}</span>
                      <span className="block text-[13px] leading-snug text-xp-muted">
                        {used.length > 0 ? `Usado en: ${used.join(", ")}` : "Formación y práctica"}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </Window>
  );
}

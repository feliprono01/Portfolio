import type { Metadata } from "next";
import Window from "@/components/xp/Window";
import Icon from "@/components/xp/Icon";
import { OTHER_PROJECTS, PROJECTS, TOTAL_TESTS, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Proyectos de Felipe Prono: AsistíAPP (entradas con QR y Mercado Pago), PsiClínica (historias clínicas cifradas), RDAM, Dooreats, asistente con RAG y agenda médica con WhatsApp.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <Window
      section="projects"
      status={[`${PROJECTS.length} objetos`, `${TOTAL_TESTS.toLocaleString("es-AR")} pruebas automatizadas en AsistíAPP`]}
      details={{
        title: "Detalles",
        body: (
          <p className="m-0">
            <b>Proyectos</b>
            <br />
            Carpeta de archivos
            <br />
            {PROJECTS.length} proyectos
          </p>
        ),
      }}
    >
      <h1 className="m-0 mb-5 font-title text-[26px] text-xp-heading">Proyectos</h1>

      <div className="xp-details-wrap">
        <table className="xp-details">
          <caption className="sr-only">Lista de proyectos</caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Tipo</th>
              <th scope="col">Año</th>
              <th scope="col" className="max-md:hidden">Contexto</th>
            </tr>
          </thead>
          <tbody>
            {PROJECTS.map((p) => (
              <tr key={p.slug}>
                <td>
                  <a href={`#${p.slug}`} className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Icon name="folder" size={18} />
                    {p.name}
                  </a>
                </td>
                <td className="whitespace-nowrap">{p.kind}</td>
                <td>{p.year ?? "—"}</td>
                <td className="text-xp-muted max-md:hidden">{p.context}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 text-[14.5px] text-xp-muted">
        <Icon name="info" size={18} />
        <span>
          <b>Otro proyecto académico en equipo:</b> {OTHER_PROJECTS}
        </span>
      </p>
    </Window>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article id={p.slug} aria-labelledby={`${p.slug}-title`} className={`scroll-mt-6 border ${p.featured ? "border-[#7f9db9]" : "border-[#d0d0bf]"} rounded`}>
      <header className={`flex flex-wrap items-center gap-x-4 gap-y-2 rounded-t px-5 py-3 max-sm:px-4 ${p.featured ? "bg-gradient-to-r from-[#dde6fa] to-white" : "bg-gradient-to-r from-[#f1efe4] to-white"}`}>
        <span className="max-sm:hidden"><Icon name="folder" size={32} /></span>
        <div className="min-w-[min(100%,240px)] flex-1">
          <h2 id={`${p.slug}-title`} className="m-0 text-[18px]">
            {p.name} <span className="font-normal text-xp-muted">— {p.subtitle}</span>
          </h2>
          <p className="m-0 text-[14px] text-xp-muted">
            {p.context}
            {p.year && <> · {p.year}</>}
          </p>
        </div>
        {p.featured && (
          <span className="rounded-sm border border-[#2f9e2a] bg-[#eaf7e8] px-2 py-0.5 text-[12.5px] font-bold text-[#1e6b1a]">
            Trabajo final · destacado
          </span>
        )}
      </header>

      <div className="px-5 pb-5 pt-4 max-sm:px-4">
        {p.metrics && (
          <dl className="m-0 mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse border border-[#d0d0bf] bg-[#fbfbf8] px-3 py-2">
                <dt className="text-[13px] text-xp-muted">{m.label}</dt>
                <dd className="m-0 font-title text-[24px] font-bold leading-tight text-xp-heading">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="m-0 grid max-w-[80ch] gap-2 pl-5 text-[15px] leading-relaxed marker:text-xp-heading">
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <ul className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0" aria-label="Tecnologías">
          {p.stack.map((t) => (
            <li key={t} className="xp-tag">
              {t}
            </li>
          ))}
        </ul>

        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="xp-btn xp-btn--default mt-5">
            <Icon name="globe" size={20} />
            Abrir demo en línea
            <span className="sr-only">(se abre en otra pestaña)</span>
          </a>
        )}
      </div>
    </article>
  );
}

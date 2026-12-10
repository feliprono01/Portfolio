import type { Metadata } from "next";
import Window from "@/components/xp/Window";
import Icon from "@/components/xp/Icon";
import { CERTIFICATIONS, EDUCATION } from "@/content/education";

export const metadata: Metadata = {
  title: "Formación",
  description:
    "Formación de Felipe Prono: Técnico Superior en Desarrollo de Software (IES Santa Fe, 2026) y certificaciones del ISPC, Cisco y Coderhouse.",
  alternates: { canonical: "/formacion" },
};

export default function FormacionPage() {
  const hours = CERTIFICATIONS.reduce((n, c) => n + c.hours, 0);

  return (
    <Window
      section="education"
      status={[`${EDUCATION.length} carreras · ${CERTIFICATIONS.length} certificaciones`, `${hours} horas certificadas`]}
    >
      <h1 className="m-0 mb-6 font-title text-[26px] text-xp-heading">Formación</h1>

      <section aria-labelledby="edu">
        <h2 id="edu" className="xp-heading">Educación</h2>
        <div className="grid gap-4">
          {EDUCATION.map((e) => (
            <article key={e.title} className="flex gap-4 rounded border border-[#d0d0bf] p-5 max-sm:flex-col max-sm:gap-3">
              <Icon name="cap" size={40} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="m-0 text-[17px]">{e.title}</h3>
                  <span className="text-[14px] text-xp-muted">{e.period}</span>
                </div>
                <p className="m-0 mt-0.5 text-[15px]">{e.institution}</p>
                {e.note && <p className="m-0 mt-1 text-[14.5px] text-xp-muted">{e.note}</p>}

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {e.status === "done" ? (
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1e6b1a]">
                      <Icon name="check" size={18} />
                      {e.statusLabel}
                    </span>
                  ) : (
                    <span className="text-[14px] font-bold text-[#7a5a00]">{e.statusLabel}</span>
                  )}
                  {e.progress && (
                    <div className="flex min-w-[220px] flex-1 items-center gap-3">
                      <div
                        className="xp-progress max-w-[260px] flex-1"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={e.progress.total}
                        aria-valuenow={e.progress.done}
                        aria-label="Materias aprobadas"
                      >
                        <span style={{ width: `${(e.progress.done / e.progress.total) * 100}%` }} />
                      </div>
                      <span className="text-[14px] text-xp-muted">
                        {e.progress.done} de {e.progress.total} materias
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="certs" className="mt-9">
        <h2 id="certs" className="xp-heading">Certificaciones</h2>
        <div className="xp-details-wrap">
          <table className="xp-details">
            <caption className="sr-only">Certificaciones</caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col" className="max-sm:hidden">Institución</th>
                <th scope="col">Horas</th>
                <th scope="col" className="max-sm:hidden">Fecha</th>
                <th scope="col">Archivo</th>
              </tr>
            </thead>
            <tbody>
              {CERTIFICATIONS.map((c) => {
                const isPdf = c.file.endsWith(".pdf");
                return (
                  <tr key={c.title}>
                    <td>
                      <b>{c.title}</b>
                      {c.reference && <span className="block text-[13px] text-xp-muted">{c.reference}</span>}
                      <span className="block text-[13px] text-xp-muted sm:hidden">
                        {c.institution} · {c.date}
                      </span>
                    </td>
                    <td className="max-sm:hidden">{c.institution}</td>
                    <td className="tabular-nums">{c.hours} h</td>
                    <td className="whitespace-nowrap max-sm:hidden">{c.date}</td>
                    <td>
                      <a href={c.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Icon name={isPdf ? "pdf" : "image"} size={18} />
                        Ver
                        <span className="sr-only">
                          certificado {c.title} ({isPdf ? "PDF" : "imagen"})
                        </span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </Window>
  );
}

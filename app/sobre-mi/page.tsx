import type { Metadata } from "next";
import Link from "next/link";
import Window from "@/components/xp/Window";
import Icon from "@/components/xp/Icon";
import { PROFILE } from "@/content/profile";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Perfil de Felipe Prono: desarrollador full stack recibido de Técnico Superior en Desarrollo de Software, cómo trabaja e idiomas.",
  alternates: { canonical: "/sobre-mi" },
};

const SYSTEM_INFO: [string, string][] = [
  ["Registrado a", PROFILE.fullName],
  ["Título", `${PROFILE.title} (2026)`],
  ["Rol", PROFILE.role],
  ["Ubicación", PROFILE.location],
];

export default function SobreMiPage() {
  return (
    <Window
      section="about"
      status={["Propiedades del sistema", PROFILE.location]}
      details={{
        title: "Detalles",
        body: (
          <p className="m-0">
            <b>Estado:</b> disponible para trabajar.
            <br />
            <Link href="/contacto">Escribime un mensaje</Link>
          </p>
        ),
      }}
    >
      <h1 className="sr-only">Sobre mí</h1>

      <section aria-labelledby="general" className="flex gap-8 border-b border-[#e5e3d6] pb-7 max-sm:flex-col max-sm:gap-5">
        <span className="avatar h-32 w-32 text-5xl max-sm:h-24 max-sm:w-24 max-sm:text-4xl">{PROFILE.initials}</span>
        <div className="min-w-0 flex-1">
          <h2 id="general" className="m-0 font-title text-[26px] text-xp-heading">
            {PROFILE.name}
          </h2>
          <dl className="m-0 mt-3 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1.5 text-[15px] max-sm:grid-cols-1 max-sm:gap-y-0">
            {SYSTEM_INFO.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-xp-muted max-sm:mt-2">{k}:</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mt-7 grid gap-6">
        <fieldset className="xp-group">
          <legend>Perfil</legend>
          <p className="m-0 max-w-[70ch] text-[16px] leading-relaxed">{PROFILE.summary}</p>
        </fieldset>

        <fieldset className="xp-group">
          <legend>Cómo trabajo</legend>
          <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
            {PROFILE.approach.map((a, i) => (
              <li key={a.title} className="flex gap-3">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-[#003c74] bg-gradient-to-b from-white to-[#d6d0c5] text-[13px] font-bold text-xp-heading">
                  {i + 1}
                </span>
                <div>
                  <h3 className="m-0 text-[15px]">{a.title}</h3>
                  <p className="m-0 mt-1 text-[14.5px] leading-relaxed text-[#333]">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </fieldset>

        <fieldset className="xp-group">
          <legend>Idiomas</legend>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {PROFILE.languages.map((l) => (
              <li key={l.name} className="flex items-start gap-3">
                <Icon name="globe" size={24} />
                <span>
                  <b>{l.name}</b>
                  <br />
                  <span className="text-[14.5px] text-xp-muted">{l.level}</span>
                </span>
              </li>
            ))}
          </ul>
        </fieldset>
      </div>
    </Window>
  );
}

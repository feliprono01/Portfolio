import Link from "next/link";
import Icon from "@/components/xp/Icon";
import DesktopIcons from "@/components/xp/DesktopIcons";
import TitleBar from "@/components/xp/TitleBar";
import WindowFrame from "@/components/xp/WindowFrame";
import { SECTIONS } from "@/content/sections";
import { LINKS, PROFILE } from "@/content/profile";
import { PROJECTS, TOTAL_TESTS } from "@/content/projects";

export default function DesktopPage() {
  const flagship = PROJECTS[0];

  return (
    <div className="mx-auto max-w-[1040px]">
      <div className="px-3 pt-4 lg:hidden">
        <DesktopIcons layout="grid" />
      </div>

      {/* Welcome window */}
      <WindowFrame winKey="welcome" className="xp-window max-md:mt-4 max-md:rounded-none max-md:border-x-0 md:mt-6 md:max-h-[calc(100dvh-var(--taskbar-h)-96px)] lg:mt-10">
        <TitleBar icon="user" title="Bienvenido — Felipe Prono" winKey="welcome" />
        <main id="contenido" tabIndex={-1} className="bg-white md:overflow-y-auto">
          <section className="flex items-center gap-6 px-8 py-8 max-sm:flex-col max-sm:items-start max-sm:px-4 max-sm:py-6" style={{ background: "linear-gradient(180deg,#5a7edc 0%,#3a63c9 100%)" }}>
            <span className="avatar h-24 w-24 text-4xl">{PROFILE.initials}</span>
            <div className="text-white">
              <h1 className="m-0 font-title text-[clamp(28px,4.4vw,44px)] leading-tight [text-shadow:1px_2px_2px_#0f1089]">
                {PROFILE.name}
              </h1>
              <p className="m-0 mt-1 text-[17px] font-bold">{PROFILE.role}</p>
              <p className="m-0 mt-1 text-[15px] text-[#e6edff]">
                {PROFILE.title} · {PROFILE.location}
              </p>
            </div>
          </section>

          <div className="grid gap-8 px-8 py-7 max-sm:px-4 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="m-0 text-[16px] leading-relaxed">{PROFILE.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/proyectos" className="xp-btn xp-btn--default">
                  <Icon name="folder" size={20} />
                  Ver proyectos
                </Link>
                <Link href="/cv" className="xp-btn">
                  <Icon name="pdf" size={20} />
                  Ver CV
                </Link>
                <Link href="/contacto" className="xp-btn">
                  <Icon name="mail" size={20} />
                  Contacto
                </Link>
              </div>
            </div>

            <fieldset className="xp-group">
              <legend>Proyecto destacado</legend>
              <h2 className="m-0 text-[17px]">
                {flagship.name} <span className="font-normal text-xp-muted">— {flagship.subtitle}</span>
              </h2>
              <p className="m-0 mt-1 text-[14px] text-xp-muted">{flagship.context}</p>
              <dl className="m-0 mt-4 grid grid-cols-2 gap-3">
                <Stat value={TOTAL_TESTS.toLocaleString("es-AR")} label="pruebas automatizadas" />
                <Stat value="5" label="perfiles con permisos" />
              </dl>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                <Link href={`/proyectos#${flagship.slug}`}>Ver detalles</Link>
                {flagship.demo && (
                  <a href={flagship.demo} target="_blank" rel="noopener noreferrer">
                    Abrir demo en línea
                  </a>
                )}
              </div>
            </fieldset>
          </div>

          <div className="border-t border-[#e5e3d6] px-8 pb-7 pt-5 max-sm:px-4">
            <h2 className="xp-heading">¿Por dónde querés empezar?</h2>
            <ul className="m-0 grid list-none gap-1 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <Link href={s.path} className="flex items-center gap-3 rounded-sm p-2 text-inherit no-underline hover:bg-[#eef3fd]">
                    <Icon name={s.icon} size={32} />
                    <span>
                      <span className="block font-bold text-xp-link underline">{s.label}</span>
                      <span className="block text-[13.5px] text-xp-muted">{s.hint}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </WindowFrame>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse border border-[#d0d0bf] bg-[#fbfbf8] px-3 py-2">
      <dt className="text-[13px] text-xp-muted">{label}</dt>
      <dd className="m-0 font-title text-[26px] font-bold leading-none text-xp-heading">{value}</dd>
    </div>
  );
}

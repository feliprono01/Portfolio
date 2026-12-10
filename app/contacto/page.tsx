import type { Metadata } from "next";
import Window from "@/components/xp/Window";
import Icon from "@/components/xp/Icon";
import ComposeForm from "@/components/xp/ComposeForm";
import { LINKS } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribile a Felipe Prono: formulario de contacto, email, LinkedIn y GitHub.",
  alternates: { canonical: "/contacto" },
};

const CHANNELS = [
  { ...LINKS.email, icon: "mail" as const, external: false },
  { ...LINKS.linkedin, icon: "linkedin" as const, external: true },
  { ...LINKS.github, icon: "github" as const, external: true },
];

export default function ContactoPage() {
  return (
    <Window section="contact" status={["Listo para enviar", "Respuesta habitual: menos de 24 h"]}>
      <h1 className="m-0 mb-2 font-title text-[26px] text-xp-heading">Contacto</h1>
      <p className="m-0 mb-6 max-w-[65ch] text-[15.5px]">
        ¿Tenés una propuesta, un proyecto o una pregunta? Escribime desde acá y te respondo al email que indiques.
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
        <ComposeForm />

        <section aria-labelledby="otros-canales">
          <h2 id="otros-canales" className="xp-heading">Otros canales</h2>
          <ul className="m-0 grid list-none gap-2 p-0">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-3 rounded-sm p-2 text-inherit no-underline hover:bg-[#eef3fd]"
                >
                  <Icon name={c.icon} size={32} />
                  <span className="min-w-0">
                    <span className="block font-bold text-xp-link underline">{c.label}</span>
                    <span className="block break-all text-[13.5px] text-xp-muted">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Window>
  );
}

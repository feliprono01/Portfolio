import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/xp/Icon";
import TitleBar from "@/components/xp/TitleBar";
import MenuBar from "@/components/xp/MenuBar";
import WindowFrame from "@/components/xp/WindowFrame";
import { LINKS, PROFILE } from "@/content/profile";

export const metadata: Metadata = {
  title: "Currículum",
  description: `Currículum de ${PROFILE.name}: ${PROFILE.title}, desarrollador full stack (Java · React). Ver o descargar en PDF.`,
  alternates: { canonical: "/cv" },
};

/** "Document viewer" window around the real PDF. */
export default function CvPage() {
  return (
    <WindowFrame winKey="cv" className="xp-window xp-window--fit mx-auto max-w-[1000px] max-md:rounded-none max-md:border-x-0">
      <TitleBar icon="pdf" title="CV_Felipe_Prono.pdf — Visor de documentos" winKey="cv" />
      <MenuBar />
      <nav className="xp-toolbar" aria-label="Acciones del documento">
        <Link className="xp-tool" href="/">
          <Icon name="back" size={24} />
          <span className="max-sm:sr-only">Escritorio</span>
        </Link>
        <span className="xp-tool-sep" aria-hidden="true" />
        <a className="xp-tool" href={LINKS.cv.href} download>
          <Icon name="pdf" size={22} />
          Descargar
        </a>
        <a className="xp-tool" href={LINKS.cv.href} target="_blank" rel="noopener noreferrer">
          <Icon name="globe" size={22} />
          <span>
            Abrir en pestaña nueva<span className="sr-only"> (PDF)</span>
          </span>
        </a>
      </nav>

      <main id="contenido" tabIndex={-1} className="flex min-h-0 flex-1 flex-col bg-[#808080] p-3 max-md:bg-white max-md:p-0">
        <h1 className="sr-only">Currículum de {PROFILE.name}</h1>
        <iframe
          src={`${LINKS.cv.href}#view=FitH&toolbar=0`}
          title={`Currículum de ${PROFILE.name} (PDF)`}
          className="min-h-0 w-full flex-1 border border-[#555] bg-white shadow-[2px_2px_6px_rgb(0_0_0/0.4)] max-md:hidden"
        />
        <div className="hidden flex-1 flex-col items-center justify-center gap-4 p-6 text-center max-md:flex">
          <Icon name="pdf" size={64} />
          <p className="m-0 text-[15px]">
            <b>CV_Felipe_Prono.pdf</b>
            <br />
            <span className="text-xp-muted">Documento PDF · 2 páginas</span>
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <a className="xp-btn xp-btn--default" href={LINKS.cv.href} target="_blank" rel="noopener noreferrer">
              Abrir
            </a>
            <a className="xp-btn" href={LINKS.cv.href} download>
              Descargar
            </a>
          </div>
        </div>
      </main>

      <div className="xp-status">
        <span>Documento PDF · 2 páginas</span>
        <span className="max-sm:hidden">Actualizado: diciembre 2026</span>
      </div>
    </WindowFrame>
  );
}

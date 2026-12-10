import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import TitleBar from "./TitleBar";
import TaskPane from "./TaskPane";
import MenuBar from "./MenuBar";
import AddressBar from "./AddressBar";
import WindowFrame from "./WindowFrame";
import { getAdjacent, getSection, type SectionId } from "@/content/sections";

interface Props {
  section: SectionId;
  /** Extra task-pane group, e.g. page-specific details. */
  details?: { title: string; body: React.ReactNode };
  status: React.ReactNode[];
  children: React.ReactNode;
}

/** An Explorer-style window. Every section page is one of these. */
export default function Window({ section, details, status, children }: Props) {
  const s = getSection(section);
  const { prev, next } = getAdjacent(section);

  return (
    <WindowFrame winKey={section} className="xp-window xp-window--fit mx-auto max-w-[1120px] max-md:rounded-none max-md:border-x-0">
      <TitleBar icon={s.icon} title={`${s.label} — Felipe Prono`} winKey={section} />
      <MenuBar />

      <nav className="xp-toolbar" aria-label="Navegación entre secciones">
        <ToolLink href={prev?.path ?? "/"} icon="back" label="Atrás" title={prev ? prev.label : "Escritorio"} />
        <ToolLink href={next?.path} icon="forward" label="Adelante" title={next?.label} />
        <span className="xp-tool-sep" aria-hidden="true" />
        <ToolLink href="/" icon="up" label="Escritorio" title="Volver al escritorio" />
        <span className="xp-tool-sep max-sm:hidden" aria-hidden="true" />
        <a className="xp-tool max-sm:hidden" href="/CV_Felipe_Prono.pdf" download>
          <Icon name="pdf" size={22} />
          Descargar CV
        </a>
      </nav>

      <AddressBar folder={s.folder} icon={s.icon} />

      <div className="xp-body">
        <TaskPane current={section} details={details} />
        <main id="contenido" className="xp-content" tabIndex={-1}>
          {children}
        </main>
      </div>

      <div className="xp-status" role="status" aria-live="off">
        {status.map((item, i) => (
          <span key={i} className={i > 0 ? "max-sm:hidden" : undefined}>
            {item}
          </span>
        ))}
      </div>
    </WindowFrame>
  );
}

function ToolLink({ href, icon, label, title }: { href?: string; icon: IconName; label: string; title?: string }) {
  if (!href) {
    return (
      <span className="xp-tool" aria-disabled="true">
        <Icon name={icon} size={24} />
        <span className="max-sm:sr-only">{label}</span>
      </span>
    );
  }
  return (
    <Link className="xp-tool" href={href} title={title}>
      <Icon name={icon} size={24} />
      <span className="max-sm:sr-only">{label}</span>
      {title && <span className="sr-only">: {title}</span>}
    </Link>
  );
}

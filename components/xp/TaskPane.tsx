import Link from "next/link";
import Icon from "./Icon";
import { SECTIONS, type SectionId } from "@/content/sections";
import { LINKS } from "@/content/profile";

/** Explorer task pane: groups collapse with the classic chevron button. */
export default function TaskPane({
  current,
  details,
}: {
  current: SectionId;
  details?: { title: string; body: React.ReactNode };
}) {
  return (
    <aside className="xp-pane" aria-label="Panel de tareas">
      <details className="xp-pane-group" open>
        <summary className="xp-pane-title">Secciones</summary>
        <nav className="xp-pane-body" aria-label="Secciones del sitio">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <Link href={s.path} className="xp-pane-link" aria-current={s.id === current ? "page" : undefined}>
                  <Icon name={s.icon} size={20} />
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      {details && (
        <details className="xp-pane-group" open>
          <summary className="xp-pane-title">{details.title}</summary>
          <div className="xp-pane-body">{details.body}</div>
        </details>
      )}

      <details className="xp-pane-group" open>
        <summary className="xp-pane-title">Otros sitios</summary>
        <div className="xp-pane-body">
          <ul>
            <li>
              <a className="xp-pane-link" href={LINKS.github.href} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={20} /> GitHub
              </a>
            </li>
            <li>
              <a className="xp-pane-link" href={LINKS.linkedin.href} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={20} /> LinkedIn
              </a>
            </li>
            <li>
              <a className="xp-pane-link" href={LINKS.cv.href} download>
                <Icon name="pdf" size={20} /> Currículum (PDF)
              </a>
            </li>
          </ul>
        </div>
      </details>
    </aside>
  );
}

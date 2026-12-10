import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import { SECTIONS } from "@/content/sections";
import { LINKS } from "@/content/profile";

const ITEMS: { href: string; icon: IconName; label: string; kind: "route" | "external" | "download" }[] = [
  ...SECTIONS.map((s) => ({ href: s.path, icon: s.icon, label: s.label, kind: "route" as const })),
  { href: LINKS.cv.href, icon: "pdf", label: "Mi CV.pdf", kind: "download" },
  { href: LINKS.github.href, icon: "github", label: "GitHub", kind: "external" },
  { href: LINKS.linkedin.href, icon: "linkedin", label: "LinkedIn", kind: "external" },
];

/** Desktop shortcuts. `layout="column"` for the desktop rail, `"grid"` for phones. */
export default function DesktopIcons({ layout }: { layout: "column" | "grid" }) {
  return (
    <nav aria-label="Íconos del escritorio">
      <ul className={`m-0 list-none p-0 ${layout === "column" ? "grid gap-3" : "grid grid-cols-4 gap-y-3 max-[400px]:grid-cols-3"}`}>
        {ITEMS.map((it) => {
          const inner = (
            <>
              <Icon name={it.icon} size={40} />
              <span>{it.label}</span>
            </>
          );
          return (
            <li key={it.href} className="flex justify-center">
              {it.kind === "route" ? (
                <Link href={it.href} className="desk-icon">{inner}</Link>
              ) : it.kind === "download" ? (
                <a href={it.href} className="desk-icon" download>{inner}</a>
              ) : (
                <a href={it.href} className="desk-icon" target="_blank" rel="noopener noreferrer">{inner}</a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

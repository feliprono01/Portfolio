"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { SECTIONS } from "@/content/sections";
import { LINKS } from "@/content/profile";

const ITEMS: { href: string; icon: IconName; label: string; kind: "route" | "external" }[] = [
  ...SECTIONS.map((s) => ({ href: s.path, icon: s.icon, label: s.label, kind: "route" as const })),
  { href: "/cv", icon: "pdf", label: "Mi CV.pdf", kind: "route" },
  { href: LINKS.github.href, icon: "github", label: "GitHub", kind: "external" },
  { href: LINKS.linkedin.href, icon: "linkedin", label: "LinkedIn", kind: "external" },
];

/**
 * Desktop shortcuts with XP behaviour for mouse users: one click selects,
 * double click opens (the second click is let through to the link). Keyboard (Enter) and touch open straight away, and they
 * stay real links, so crawlers and middle-click keep working.
 */
export default function DesktopIcons({ layout }: { layout: "column" | "grid" }) {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!selected) return;
    const clear = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".desk-icon")) setSelected(null);
    };
    document.addEventListener("mousedown", clear);
    return () => document.removeEventListener("mousedown", clear);
  }, [selected]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>, it: (typeof ITEMS)[number]) => {
    const native = e.nativeEvent as PointerEvent;
    const isMouse = native.pointerType
      ? native.pointerType === "mouse"
      : e.detail > 0 && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isMouse || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (e.detail < 2) {
      e.preventDefault();
      setSelected(it.href);
    }
  };

  return (
    <nav aria-label="Íconos del escritorio">
      <ul className={`m-0 list-none p-0 ${layout === "column" ? "grid gap-3" : "grid grid-cols-4 gap-y-3 max-[400px]:grid-cols-3"}`}>
        {ITEMS.map((it) => {
          const props = {
            className: `desk-icon ${selected === it.href ? "is-selected" : ""}`,
            onClick: (e: React.MouseEvent<HTMLAnchorElement>) => onClick(e, it),
          };
          const inner = (
            <>
              <Icon name={it.icon} size={40} />
              <span>{it.label}</span>
            </>
          );
          return (
            <li key={it.href} className="flex justify-center">
              {it.kind === "route" ? (
                <Link href={it.href} {...props}>
                  {inner}
                </Link>
              ) : (
                <a href={it.href} target="_blank" rel="noopener noreferrer" {...props}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

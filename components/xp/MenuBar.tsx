"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { LINKS } from "@/content/profile";

type Item = { label: string; run: () => void };

/** Working File / View / Help menus, keyboard accessible. */
export default function MenuBar() {
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [about, setAbout] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  const windowEl = () => bar.current?.closest(".xp-window");

  const menus: Record<string, Item[]> = {
    Archivo: [
      { label: "Descargar CV (PDF)", run: () => { const a = document.createElement("a"); a.href = LINKS.cv.href; a.download = ""; a.click(); } },
      { label: "Imprimir…", run: () => window.print() },
      { label: "Cerrar", run: () => router.push("/") },
    ],
    Ver: [
      { label: "Maximizar / restaurar", run: () => windowEl()?.classList.toggle("is-maximized") },
      { label: "Volver al centro", run: () => { const w = windowEl() as HTMLElement | null; if (w) w.style.transform = ""; } },
    ],
    Ayuda: [{ label: "Acerca de Prono XP", run: () => setAbout(true) }],
  };

  useEffect(() => {
    if (!open) return;
    bar.current?.querySelector<HTMLElement>(`[data-menu="${open}"] [role="menuitem"]`)?.focus();
    const onDown = (e: MouseEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        bar.current?.querySelector<HTMLElement>(`[data-trigger="${open}"]`)?.focus();
        setOpen(null);
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const items = Array.from(bar.current?.querySelectorAll<HTMLElement>(`[data-menu="${open}"] [role="menuitem"]`) ?? []);
        const i = items.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div ref={bar} className="xp-menubar max-sm:hidden">
        {Object.entries(menus).map(([name, items]) => (
          <div key={name} className="relative" data-menu={name}>
            <button
              type="button"
              data-trigger={name}
              className="xp-menu-trigger"
              aria-haspopup="menu"
              aria-expanded={open === name}
              onClick={() => setOpen(open === name ? null : name)}
              onMouseEnter={() => open && setOpen(name)}
            >
              {name}
            </button>
            {open === name && (
              <div role="menu" aria-label={name} className="xp-menu">
                {items.map((it) => (
                  <button
                    key={it.label}
                    type="button"
                    role="menuitem"
                    className="xp-menu-item"
                    onClick={() => {
                      setOpen(null);
                      it.run();
                    }}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {about && (
        <div className="fixed inset-0 z-[300] grid place-items-center bg-black/20 p-4" onMouseDown={(e) => e.target === e.currentTarget && setAbout(false)}>
          <div className="xp-window w-full max-w-[420px]" role="dialog" aria-modal="true" aria-labelledby="about-title">
            <div className="xp-titlebar">
              <Icon name="info" size={18} />
              <h2 id="about-title" className="flex-1">Acerca de Prono XP</h2>
            </div>
            <div className="p-5 text-[14.5px]">
              <p className="m-0">
                <b>Prono XP</b> — portfolio de Felipe Prono.
              </p>
              <p className="m-0 mt-2">
                Un homenaje a la estética Luna, hecho a mano con Next.js, React, TypeScript y Tailwind CSS. Sin imágenes del
                sistema original: íconos y fondo (el Puente Colgante de Santa Fe) dibujados en SVG.
              </p>
              <div className="mt-5 flex justify-end">
                <button type="button" className="xp-btn xp-btn--default" autoFocus onClick={() => setAbout(false)}>
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

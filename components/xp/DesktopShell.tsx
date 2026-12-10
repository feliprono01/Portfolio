"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sendCommand, setWin, WELCOME } from "@/lib/shell";
import { play } from "@/lib/sound";

/**
 * Desktop-wide behaviour: right-click context menu on the wallpaper and the
 * Explorer "navigation click" sound on internal links.
 */
export default function DesktopShell() {
  const router = useRouter();
  const pathname = usePathname();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onContext = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest(".xp-window,.taskbar,.start-menu,.balloon,a,button,input,textarea,.login,.boot")) return;
      e.preventDefault();
      setMenu({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 180) });
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='/']");
      if (a && !a.hasAttribute("download") && !e.defaultPrevented) play("click");
    };
    document.addEventListener("contextmenu", onContext);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const items = Array.from(ref.current?.querySelectorAll<HTMLElement>("button") ?? []);
          const i = items.indexOf(document.activeElement as HTMLElement);
          e.preventDefault();
          items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
        }
        return;
      }
      if (e instanceof MouseEvent && ref.current?.contains(e.target as Node)) return;
      setMenu(null);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
      window.removeEventListener("resize", close);
    };
  }, [menu]);

  if (!menu) return null;

  const items: { label: string; run: () => void; sep?: boolean }[] = [
    { label: "Organizar íconos", run: () => sendCommand("arrange-icons") },
    { label: "Actualizar", run: () => router.refresh() },
    {
      label: "Mostrar bienvenida",
      run: () => {
        setWin(WELCOME, "open");
        if (pathname !== "/") router.push("/");
      },
    },
    { label: "Ver mi CV", run: () => router.push("/cv") },
    { label: "Propiedades", run: () => sendCommand("display"), sep: true },
  ];

  return (
    <div ref={ref} role="menu" aria-label="Menú del escritorio" className="xp-menu fixed z-[250]" style={{ left: menu.x, top: menu.y }}>
      {items.map((it) => (
        <div key={it.label} className={it.sep ? "mt-0.5 border-t border-[#c5c5c5] pt-0.5" : undefined}>
          <button
            type="button"
            role="menuitem"
            className={`xp-menu-item w-full ${it.label === "Propiedades" ? "font-bold" : ""}`}
            onClick={() => {
              setMenu(null);
              it.run();
            }}
          >
            {it.label}
          </button>
        </div>
      ))}
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { SECTIONS } from "@/content/sections";
import { LINKS, PROFILE } from "@/content/profile";

const BALLOON_KEY = "pronoxp:balloon-seen";

export default function Taskbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [balloon, setBalloon] = useState(false);
  const [display, setDisplay] = useState(false);
  const startRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const current = SECTIONS.find((s) => s.path === pathname);
  const task: { icon: IconName; label: string } = current
    ? { icon: current.icon, label: current.label }
    : { icon: "user", label: "Bienvenido" };

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) startRef.current?.focus();
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Outside click + Escape + arrow-key roving inside the menu.
  useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !startRef.current?.contains(t)) close(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close(true);
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a,button") ?? []);
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (i === -1) return;
      e.preventDefault();
      const n = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
      items[n].focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // "Available for work" balloon: once per browser session.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(BALLOON_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = window.setTimeout(() => setBalloon(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  const dismissBalloon = () => {
    setBalloon(false);
    try {
      sessionStorage.setItem(BALLOON_KEY, "1");
    } catch {}
  };

  return (
    <>
      {open && <StartMenu menuRef={menuRef} onDisplay={() => { setOpen(false); setDisplay(true); }} />}
      {display && <DisplayProperties onClose={() => { setDisplay(false); startRef.current?.focus(); }} />}

      {balloon && (
        <div className="balloon" role="status">
          <div className="flex items-start gap-2">
            <Icon name="info" size={18} />
            <p className="m-0 flex-1 font-bold">Felipe está disponible para trabajar</p>
            <button
              type="button"
              onClick={dismissBalloon}
              className="grid h-6 w-6 place-items-center rounded border border-[#a7a7a7] bg-white text-xs leading-none"
              aria-label="Cerrar aviso"
            >
              ✕
            </button>
          </div>
          <p className="m-0 mt-1 pl-[26px]">
            Desarrollador full stack (Java · React), recibido en 2026.{" "}
            <Link href="/contacto" onClick={dismissBalloon} className="font-bold">
              Escribime
            </Link>
          </p>
        </div>
      )}

      <div className="taskbar" role="navigation" aria-label="Barra de tareas">
        <button
          ref={startRef}
          type="button"
          className="start-btn"
          aria-expanded={open}
          aria-controls="start-menu"
          aria-haspopup="true"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-white">
            <Icon name="brace" size={22} />
          </span>
          inicio
        </button>

        <span className="task-btn max-[420px]:hidden" aria-current="page">
          <Icon name={task.icon} size={18} />
          <span className="truncate">{task.label}</span>
        </span>

        <div className="tray">
          <button
            type="button"
            className="tray-icon"
            aria-label="Estado: disponible para trabajar"
            onClick={() => setBalloon((b) => !b)}
          >
            <span className="block h-3 w-3 rounded-full border border-white bg-[#3fd13a] shadow-[0_0_4px_#3fd13a]" />
          </button>
          <Clock />
        </div>
      </div>
    </>
  );
}

function StartMenu({ menuRef, onDisplay }: { menuRef: React.RefObject<HTMLDivElement>; onDisplay: () => void }) {
  const pinned = SECTIONS.filter((s) => s.id === "projects" || s.id === "contact");
  const rest = SECTIONS.filter((s) => s.id !== "projects" && s.id !== "contact");
  return (
    <div ref={menuRef} id="start-menu" className="start-menu" aria-label="Menú inicio" role="dialog">
      <div className="start-head">
        <span className="avatar h-12 w-12 text-lg">{PROFILE.initials}</span>
        {PROFILE.name}
      </div>
      <div className="start-cols">
        <nav className="start-col" aria-label="Secciones">
          {pinned.map((s) => (
            <Link key={s.id} href={s.path} className="start-item">
              <Icon name={s.icon} size={32} />
              <span>
                <b>{s.label}</b>
                <small>{s.hint}</small>
              </span>
            </Link>
          ))}
          <div className="start-sep" />
          {rest.map((s) => (
            <Link key={s.id} href={s.path} className="start-item">
              <Icon name={s.icon} size={24} />
              {s.label}
            </Link>
          ))}
        </nav>
        <nav className="start-col start-col--right" aria-label="Enlaces">
          <a className="start-item" href={LINKS.cv.href} download>
            <Icon name="pdf" size={24} />
            <b>Mi currículum</b>
          </a>
          <a className="start-item" href={LINKS.github.href} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={24} />
            GitHub
          </a>
          <a className="start-item" href={LINKS.linkedin.href} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" size={24} />
            LinkedIn
          </a>
          <a className="start-item" href={LINKS.email.href}>
            <Icon name="mail" size={24} />
            Correo
          </a>
          <div className="start-sep" />
          <button type="button" className="start-item w-full border-0 bg-transparent text-left font-[inherit]" onClick={onDisplay}>
            <Icon name="monitor" size={24} />
            Propiedades de pantalla
          </button>
        </nav>
      </div>
      <div className="start-foot">
        <Link href="/">
          <Icon name="desktop" size={22} />
          Mostrar escritorio
        </Link>
      </div>
    </div>
  );
}

const WALLPAPERS = [
  { id: "hills", label: "Colinas", preview: "linear-gradient(180deg,#2f80e8 0 55%,#5fbf3a 55% 100%)" },
  { id: "bridge", label: "Puente Colgante (Santa Fe)", preview: "linear-gradient(180deg,#2a6ee0 0 45%,#f3d7a6 58%,#1d4ea8 62% 100%)" },
] as const;
type WallpaperId = (typeof WALLPAPERS)[number]["id"];

function applyWallpaper(id: WallpaperId) {
  if (id === "bridge") document.documentElement.dataset.wallpaper = "bridge";
  else delete document.documentElement.dataset.wallpaper;
  try {
    localStorage.setItem("pronoxp:wallpaper", id);
  } catch {}
}

/** "Display Properties" dialog: choose the desktop background. */
function DisplayProperties({ onClose }: { onClose: () => void }) {
  const initial: WallpaperId = (typeof document !== "undefined" && document.documentElement.dataset.wallpaper === "bridge") ? "bridge" : "hills";
  const [choice, setChoice] = useState<WallpaperId>(initial);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[300] grid place-items-center bg-black/20 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="xp-window w-full max-w-[400px]" role="dialog" aria-modal="true" aria-labelledby="display-title">
        <div className="xp-titlebar">
          <Icon name="monitor" size={18} />
          <h2 id="display-title" className="flex-1">Propiedades de pantalla</h2>
          <button type="button" className="xp-title-btn xp-title-btn--close" aria-label="Cerrar" onClick={onClose}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="p-4 text-[14px]">
          <div className="mx-auto mb-4 w-[180px] rounded-t-md border-[10px] border-b-[14px] border-[#d6d0c5] shadow-[inset_0_0_0_1px_#888]">
            <div className="h-[100px]" style={{ background: WALLPAPERS.find((w) => w.id === choice)!.preview }} />
          </div>
          <fieldset className="xp-group">
            <legend>Fondo de escritorio</legend>
            {WALLPAPERS.map((w) => (
              <label key={w.id} className="flex min-h-[32px] cursor-pointer items-center gap-2">
                <input type="radio" name="wallpaper" checked={choice === w.id} onChange={() => setChoice(w.id)} autoFocus={choice === w.id} />
                {w.label}
              </label>
            ))}
          </fieldset>
          <div className="mt-4 flex justify-end gap-2">
            <button type="button" className="xp-btn xp-btn--default" onClick={() => { applyWallpaper(choice); onClose(); }}>Aceptar</button>
            <button type="button" className="xp-btn" onClick={onClose}>Cancelar</button>
            <button type="button" className="xp-btn max-sm:hidden" onClick={() => applyWallpaper(choice)}>Aplicar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
    setNow(fmt());
    const id = window.setInterval(() => setNow(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <time className="min-w-[38px] text-center tabular-nums" suppressHydrationWarning>
      {now ?? " "}
    </time>
  );
}

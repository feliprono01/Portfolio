"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Icon, { type IconName } from "./Icon";
import Dialog from "./Dialog";
import BrandMark from "./BrandMark";
import { SECTIONS } from "@/content/sections";
import { LINKS, PROFILE } from "@/content/profile";
import { onCommand, sendCommand, setWin, useWin, WELCOME } from "@/lib/shell";
import { getVolume, play, setMuted, setVolume, subscribeVolume } from "@/lib/sound";

const BALLOON_KEY = "pronoxp:balloon-seen";

function useCurrentTask(pathname: string): { key: string; icon: IconName; label: string } | null {
  const section = SECTIONS.find((s) => s.path === pathname);
  if (section) return { key: section.id, icon: section.icon, label: section.label };
  if (pathname === "/cv") return { key: "cv", icon: "pdf", label: "CV_Felipe_Prono.pdf" };
  if (pathname === "/") return { key: WELCOME, icon: "user", label: "Bienvenido" };
  return null;
}

export default function Taskbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [balloon, setBalloon] = useState(false);
  const [dialog, setDialog] = useState<null | "display" | "logoff" | "shutdown">(null);
  const [volOpen, setVolOpen] = useState(false);
  const startRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const task = useCurrentTask(pathname);
  const taskState = useWin(task?.key ?? "__none");

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) startRef.current?.focus();
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Outside click + Escape + arrow-key roving inside the menu.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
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
      items[e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length].focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Commands from elsewhere (desktop context menu, login screen).
  useEffect(
    () =>
      onCommand((cmd) => {
        if (cmd === "display") setDialog("display");
        if (cmd === "welcome-tips") {
          let seen = false;
          try {
            seen = sessionStorage.getItem(BALLOON_KEY) === "1";
          } catch {}
          if (!seen) showBalloon();
        }
      }),
    [],
  );

  // Returning visitors in the same session never get the login screen, so
  // nothing else would trigger the first balloon for them.
  useEffect(() => {
    if (document.documentElement.dataset.login === "pending") return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(BALLOON_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = window.setTimeout(showBalloon, 1500);
    return () => window.clearTimeout(t);
  }, []);

  function showBalloon() {
    setBalloon(true);
    play("notify");
  }
  const dismissBalloon = () => {
    setBalloon(false);
    try {
      sessionStorage.setItem(BALLOON_KEY, "1");
    } catch {}
  };

  const toggleTask = () => {
    if (!task) return;
    if (taskState === "open") {
      play("minimize");
      setWin(task.key, "minimized");
    } else {
      play("restore");
      setWin(task.key, "open");
    }
  };

  return (
    <>
      {open && (
        <StartMenu
          menuRef={menuRef}
          onAction={(a) => {
            setOpen(false);
            if (a === "welcome") {
              setWin(WELCOME, "open");
              return;
            }
            setDialog(a);
          }}
          pathname={pathname}
        />
      )}
      {dialog === "display" && <DisplayProperties onClose={() => setDialog(null)} />}
      {dialog === "logoff" && <SessionDialog kind="logoff" onClose={() => setDialog(null)} />}
      {dialog === "shutdown" && <SessionDialog kind="shutdown" onClose={() => setDialog(null)} />}

      {balloon && (
        <div className="balloon" role="status">
          <div className="flex items-start gap-2">
            <Icon name="info" size={18} />
            <p className="m-0 flex-1 font-bold">Bienvenido a Prono XP</p>
            <button type="button" onClick={dismissBalloon} className="balloon-close" aria-label="Cerrar aviso">
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1L1 7" stroke="#555" strokeWidth="1.6" /></svg>
            </button>
          </div>
          <div className="pl-[26px]">
            <p className="m-0 mt-1">El portfolio de {PROFILE.name}, armado como un escritorio.</p>
            <ul className="m-0 mt-1 pl-4">
              <li>Doble clic en un ícono para abrirlo</li>
              <li>O usá el menú Inicio</li>
              <li className="max-md:hidden">Clic derecho en el escritorio para más opciones</li>
            </ul>
            <p className="m-0 mt-2 flex items-center gap-2 border-t border-[#d8d8b8] pt-2">
              <span className="block h-2.5 w-2.5 rounded-full bg-[#3fd13a]" />
              Disponible para trabajar.{" "}
              <Link href="/contacto" onClick={dismissBalloon} className="font-bold">
                Escribime
              </Link>
            </p>
          </div>
        </div>
      )}

      {volOpen && <VolumePanel onClose={() => setVolOpen(false)} />}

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

        {task && taskState !== "closed" && (
          <button
            type="button"
            className={`task-btn max-[420px]:hidden ${taskState === "open" ? "task-btn--active" : ""}`}
            aria-pressed={taskState === "open"}
            title={taskState === "open" ? "Minimizar" : "Restaurar"}
            onClick={toggleTask}
          >
            <Icon name={task.icon} size={18} />
            <span className="truncate">{task.label}</span>
          </button>
        )}

        <div className="tray">
          <button type="button" className="tray-icon" aria-label="Mostrar mensaje de bienvenida" title="Mostrar mensaje de bienvenida" onClick={() => (balloon ? dismissBalloon() : showBalloon())}>
            <Icon name="info" size={18} />
          </button>
          <VolumeButton onClick={() => setVolOpen((v) => !v)} expanded={volOpen} />
          <Clock />
        </div>
      </div>
    </>
  );
}

/* ─── Start menu ─────────────────────────────────────────────── */
type StartAction = "display" | "logoff" | "shutdown" | "welcome";

function StartMenu({
  menuRef,
  onAction,
  pathname,
}: {
  menuRef: React.RefObject<HTMLDivElement>;
  onAction: (a: StartAction) => void;
  pathname: string;
}) {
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
          {pathname === "/" ? (
            <button type="button" className="start-item start-item--btn" onClick={() => onAction("welcome")}>
              <Icon name="user" size={24} />
              Bienvenida
            </button>
          ) : null}
        </nav>
        <nav className="start-col start-col--right" aria-label="Enlaces">
          <Link className="start-item" href="/cv">
            <Icon name="pdf" size={24} />
            <b>Mi currículum</b>
          </Link>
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
          <button type="button" className="start-item start-item--btn" onClick={() => onAction("display")}>
            <Icon name="monitor" size={24} />
            Propiedades de pantalla
          </button>
        </nav>
      </div>
      <div className="start-foot">
        <button type="button" onClick={() => onAction("logoff")}>
          <Icon name="logoff" size={22} />
          Cerrar sesión
        </button>
        <button type="button" onClick={() => onAction("shutdown")}>
          <Icon name="power" size={22} />
          Apagar equipo
        </button>
      </div>
    </div>
  );
}

/* ─── Log off / Turn off dialogs ─────────────────────────────── */
function SessionDialog({ kind, onClose }: { kind: "logoff" | "shutdown"; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("button[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const run = (cmd: "logoff" | "restart" | "shutdown") => {
    onClose();
    sendCommand(cmd);
  };

  const title = kind === "logoff" ? "Cerrar sesión en Prono XP" : "Apagar el equipo";
  return (
    <div className="session-veil" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} className="session-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="session-head">
          <h2 className="m-0 text-[17px] font-normal">{title}</h2>
          <BrandMark size={34} id="session-mark" />
        </div>
        <div className="session-body">
          {kind === "logoff" ? (
            <SessionButton icon="logoff" label="Cerrar sesión" onClick={() => run("logoff")} autoFocus />
          ) : (
            <>
              <SessionButton icon="restart" label="Reiniciar" onClick={() => run("restart")} />
              <SessionButton icon="power" label="Apagar" onClick={() => run("shutdown")} autoFocus />
            </>
          )}
        </div>
        <div className="session-foot">
          <button type="button" className="xp-btn" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

function SessionButton({ icon, label, onClick, autoFocus }: { icon: IconName; label: string; onClick: () => void; autoFocus?: boolean }) {
  return (
    <button type="button" className="session-btn" onClick={onClick} data-autofocus={autoFocus ? "" : undefined}>
      <Icon name={icon} size={40} />
      <span>{label}</span>
    </button>
  );
}

/* ─── Volume ─────────────────────────────────────────────────── */
function useVolume() {
  return useSyncExternalStore(subscribeVolume, () => JSON.stringify(getVolume()), () => JSON.stringify({ volume: 0.6, muted: false }));
}

function VolumeButton({ onClick, expanded }: { onClick: () => void; expanded: boolean }) {
  const { volume, muted } = JSON.parse(useVolume()) as { volume: number; muted: boolean };
  const silent = muted || volume === 0;
  return (
    <button type="button" className="tray-icon" aria-label="Ajustar volumen" title="Volumen" aria-expanded={expanded} onClick={onClick}>
      <Icon name={silent ? "volume-mute" : "volume"} size={20} />
    </button>
  );
}

function VolumePanel({ onClose }: { onClose: () => void }) {
  const { volume, muted } = JSON.parse(useVolume()) as { volume: number; muted: boolean };
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("input")?.focus();
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!ref.current?.contains(t) && !t.closest('[aria-label="Ajustar volumen"]')) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div ref={ref} className="volume-panel" role="dialog" aria-label="Volumen">
      <p className="m-0 text-center text-[13px]">Volumen</p>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={Math.round(volume * 100)}
        onChange={(e) => setVolume(Number(e.target.value) / 100)}
        onPointerUp={() => play("ding")}
        onKeyUp={() => play("ding")}
        className="volume-slider"
        aria-label="Volumen"
      />
      <label className="flex cursor-pointer items-center gap-1.5 text-[13px]">
        <input type="checkbox" checked={muted} onChange={(e) => setMuted(e.target.checked)} />
        Silencio
      </label>
    </div>
  );
}

/* ─── Display properties ─────────────────────────────────────── */
const WALLPAPERS = [
  { id: "hills", label: "Pradera (predeterminado)", preview: "linear-gradient(180deg,#1f6ae0 0 50%,#5fbf3a 50% 100%)" },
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

function DisplayProperties({ onClose }: { onClose: () => void }) {
  const initial: WallpaperId = typeof document !== "undefined" && document.documentElement.dataset.wallpaper === "bridge" ? "bridge" : "hills";
  const [choice, setChoice] = useState<WallpaperId>(initial);

  return (
    <Dialog title="Propiedades de pantalla" icon="monitor" onClose={onClose} width={400} sound={null}>
      <div className="p-4 text-[14px]">
        <div className="mx-auto mb-4 w-[180px] rounded-t-md border-[10px] border-b-[14px] border-[#d6d0c5] shadow-[inset_0_0_0_1px_#888]">
          <div className="h-[100px]" style={{ background: WALLPAPERS.find((w) => w.id === choice)!.preview }} />
        </div>
        <fieldset className="xp-group">
          <legend>Fondo de escritorio</legend>
          {WALLPAPERS.map((w) => (
            <label key={w.id} className="flex min-h-[32px] cursor-pointer items-center gap-2">
              <input type="radio" name="wallpaper" checked={choice === w.id} onChange={() => setChoice(w.id)} data-autofocus={choice === w.id ? "" : undefined} />
              {w.label}
            </label>
          ))}
        </fieldset>
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="xp-btn xp-btn--default" onClick={() => { applyWallpaper(choice); onClose(); }}>
            Aceptar
          </button>
          <button type="button" className="xp-btn" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="xp-btn max-sm:hidden" onClick={() => applyWallpaper(choice)}>
            Aplicar
          </button>
        </div>
      </div>
    </Dialog>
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

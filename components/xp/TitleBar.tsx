"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon, { type IconName } from "./Icon";
import { setWin, WELCOME } from "@/lib/shell";
import { play } from "@/lib/sound";

/**
 * Title bar with working controls: minimise and close return to the desktop,
 * maximise toggles full-bleed, and on wide screens with a mouse the window
 * can be dragged around by its title bar (double-click restores/maximises).
 */
export default function TitleBar({
  icon,
  title,
  as: Tag = "p",
  maximizable = true,
  draggable = true,
  winKey,
}: {
  icon: IconName;
  title: string;
  as?: "p" | "h1" | "h2";
  maximizable?: boolean;
  draggable?: boolean;
  /** When set, minimise/close act on the shell's window state. */
  winKey?: string;
}) {
  const router = useRouter();
  const minimize = () => {
    if (!winKey) return;
    play("minimize");
    setWin(winKey, "minimized");
  };
  const closeWin = () => {
    if (!winKey) return;
    play("click");
    if (winKey === WELCOME) setWin(WELCOME, "closed");
    else router.push("/");
  };
  const toggleMax = (win: Element | null, btn?: Element | null) => {
    if (!win) return;
    const max = win.classList.toggle("is-maximized");
    if (max) (win as HTMLElement).style.transform = "";
    btn?.setAttribute("aria-pressed", String(max));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a,button")) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const win = e.currentTarget.closest<HTMLElement>(".xp-window");
    if (!win || win.classList.contains("is-maximized")) return;

    const m = /translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/.exec(win.style.transform);
    const baseX = m ? parseFloat(m[1]) : 0;
    const baseY = m ? parseFloat(m[2]) : 0;
    const startX = e.clientX;
    const startY = e.clientY;
    const rect = win.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    win.classList.add("is-dragging");

    const move = (ev: PointerEvent) => {
      let dx = ev.clientX - startX;
      let dy = ev.clientY - startY;
      // Keep the title bar reachable.
      dy = Math.max(dy, -rect.top);
      dx = Math.min(Math.max(dx, -rect.right + 120), window.innerWidth - rect.left - 120);
      win.style.transform = `translate(${baseX + dx}px, ${baseY + dy}px)`;
    };
    const up = () => {
      win.classList.remove("is-dragging");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div
      className={`xp-titlebar ${draggable ? "lg:cursor-move" : ""}`}
      onPointerDown={onPointerDown}
      onDoubleClick={maximizable ? (e) => toggleMax(e.currentTarget.closest(".xp-window"), e.currentTarget.querySelector("[data-max]")) : undefined}
    >
      <Icon name={icon} size={18} />
      <Tag className="flex-1">{title}</Tag>
      {winKey ? (
        <button type="button" className="xp-title-btn" aria-label="Minimizar" onClick={minimize}>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="7" width="6" height="2.2" fill="#fff" /></svg>
        </button>
      ) : (
        <Link href="/" className="xp-title-btn" aria-label="Minimizar y volver al escritorio">
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="7" width="6" height="2.2" fill="#fff" /></svg>
        </Link>
      )}
      {maximizable && (
        <button
          type="button"
          data-max
          className="xp-title-btn max-lg:hidden"
          aria-label="Maximizar"
          aria-pressed="false"
          onClick={(e) => toggleMax(e.currentTarget.closest(".xp-window"), e.currentTarget)}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="#fff" strokeWidth="1.4" /><rect x="1.5" y="1.5" width="9" height="2.4" fill="#fff" /></svg>
        </button>
      )}
      {winKey ? (
        <button type="button" className="xp-title-btn xp-title-btn--close" aria-label="Cerrar" onClick={closeWin}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      ) : (
        <Link href="/" className="xp-title-btn xp-title-btn--close" aria-label="Cerrar y volver al escritorio">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
        </Link>
      )}
    </div>
  );
}

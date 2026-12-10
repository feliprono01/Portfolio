"use client";

import { useEffect, useRef } from "react";
import Icon, { type IconName } from "./Icon";
import { play } from "@/lib/sound";

/** Modal XP dialog: title bar with close, Escape closes, focus stays inside. */
export default function Dialog({
  title,
  icon,
  onClose,
  children,
  width = 420,
  sound = "ding",
}: {
  title: string;
  icon: IconName;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
  sound?: "ding" | null;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sound) play(sound);
    const prev = document.activeElement as HTMLElement | null;
    const box = ref.current;
    (box?.querySelector<HTMLElement>("[autofocus],[data-autofocus]") ?? box?.querySelector<HTMLElement>("button,input,a"))?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !box) return;
      const f = Array.from(box.querySelectorAll<HTMLElement>("button,input,a[href],select,textarea")).filter((el) => !el.hasAttribute("disabled"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[300] grid place-items-center bg-black/20 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} className="xp-window w-full" style={{ maxWidth: width }} role="dialog" aria-modal="true" aria-label={title}>
        <div className="xp-titlebar">
          <Icon name={icon} size={18} />
          <h2 className="flex-1">{title}</h2>
          <button type="button" className="xp-title-btn xp-title-btn--close" aria-label="Cerrar" onClick={onClose}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

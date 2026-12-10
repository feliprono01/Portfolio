"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { SECTIONS } from "@/content/sections";
import { LINKS } from "@/content/profile";
import { onCommand } from "@/lib/shell";

type Item = { href: string; icon: IconName; label: string; kind: "route" | "external" };

const ITEMS: Item[] = [
  ...SECTIONS.map((s) => ({ href: s.path, icon: s.icon, label: s.label, kind: "route" as const })),
  { href: "/cv", icon: "pdf", label: "Mi CV.pdf", kind: "route" },
  { href: LINKS.github.href, icon: "github", label: "GitHub", kind: "external" },
  { href: LINKS.linkedin.href, icon: "linkedin", label: "LinkedIn", kind: "external" },
];

const POS_KEY = "pronoxp:icon-cells";
const CELL_W = 96;
const CELL_H = 86;
const PAD_X = 8;
const PAD_Y = 12;
const DRAG_THRESHOLD = 4;
/** Presses that start on these never begin a selection rectangle. */
const NO_BAND = ".xp-window,.taskbar,.start-menu,.balloon,.volume-panel,.xp-menu,.session-veil,.login,.boot,[role=dialog],a,button,input,textarea,select,label,summary";

type Cell = { c: number; r: number };

const isMouse = (e: { pointerType?: string }) => e.pointerType === "mouse";

/**
 * Desktop shortcuts.
 * - Grid layout (small screens): plain links, tap opens.
 * - Free layout (lg+): Windows-style desktop. Click selects, double click
 *   opens, Ctrl+click toggles, dragging on the wallpaper draws a selection
 *   rectangle, and selected icons can be dragged and snap to a grid
 *   (positions are remembered). Keyboard still opens with Enter.
 */
export default function DesktopIcons({ layout }: { layout: "column" | "grid" }) {
  return layout === "grid" ? <GridIcons /> : <FreeIcons />;
}

function IconLink({ it, ...rest }: { it: Item } & React.AnchorHTMLAttributes<HTMLAnchorElement> & { "data-href"?: string }) {
  const inner = (
    <>
      <Icon name={it.icon} size={40} />
      <span>{it.label}</span>
    </>
  );
  return it.kind === "route" ? (
    <Link href={it.href} draggable={false} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={it.href} target="_blank" rel="noopener noreferrer" draggable={false} {...rest}>
      {inner}
    </a>
  );
}

function GridIcons() {
  return (
    <nav aria-label="Íconos del escritorio">
      <ul className="m-0 grid list-none grid-cols-4 gap-y-3 p-0 max-[400px]:grid-cols-3">
        {ITEMS.map((it) => (
          <li key={it.href} className="flex justify-center">
            <IconLink it={it} className="desk-icon" />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ─── Free-form desktop (lg+) ─────────────────────────────────── */

function gridSize() {
  const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--taskbar-h")) || 30;
  return {
    cols: Math.max(1, Math.floor((window.innerWidth - PAD_X) / CELL_W)),
    rows: Math.max(1, Math.floor((window.innerHeight - bar - PAD_Y) / CELL_H)),
  };
}

function defaultCells(rows: number): Record<string, Cell> {
  const out: Record<string, Cell> = {};
  ITEMS.forEach((it, i) => (out[it.href] = { c: Math.floor(i / rows), r: i % rows }));
  return out;
}

/** Puts every icon on a distinct on-screen cell; `first` keep their spot in priority. */
function resolve(saved: Record<string, Cell>, cols: number, rows: number, first: string[] = []): Record<string, Cell> {
  const taken = new Set<string>();
  const out: Record<string, Cell> = {};
  const fallback = defaultCells(rows);
  const order = [...first, ...ITEMS.map((i) => i.href).filter((h) => !first.includes(h))];
  for (const href of order) {
    const want = saved[href] ?? fallback[href];
    let cell = { c: Math.min(Math.max(want.c, 0), cols - 1), r: Math.min(Math.max(want.r, 0), rows - 1) };
    if (taken.has(`${cell.c},${cell.r}`)) {
      let best: Cell | null = null;
      let bestD = Infinity;
      for (let c = 0; c < cols; c++)
        for (let r = 0; r < rows; r++) {
          if (taken.has(`${c},${r}`)) continue;
          const d = (c - cell.c) ** 2 + (r - cell.r) ** 2;
          if (d < bestD) {
            bestD = d;
            best = { c, r };
          }
        }
      if (best) cell = best;
    }
    taken.add(`${cell.c},${cell.r}`);
    out[href] = cell;
  }
  return out;
}

function FreeIcons() {
  const [cells, setCells] = useState<Record<string, Cell> | null>(null);
  const [size, setSize] = useState({ cols: 12, rows: 8 });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const [band, setBand] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const suppressClick = useRef(false);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  // Saved positions + viewport size.
  useEffect(() => {
    let saved: Record<string, Cell> = {};
    try {
      saved = JSON.parse(localStorage.getItem(POS_KEY) ?? "{}");
    } catch {}
    const update = () => setSize(gridSize());
    update();
    setCells(saved);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // "Organizar íconos" from the desktop context menu.
  useEffect(
    () =>
      onCommand((cmd) => {
        if (cmd !== "arrange-icons") return;
        setCells({});
        try {
          localStorage.removeItem(POS_KEY);
        } catch {}
      }),
    [],
  );

  const placed = useMemo(() => resolve(cells ?? {}, size.cols, size.rows), [cells, size]);

  const save = useCallback((next: Record<string, Cell>) => {
    setCells(next);
    try {
      localStorage.setItem(POS_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  // Rubber-band selection on the wallpaper; any other press clears the selection.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest(".desk-icon")) return;
      if (!isMouse(e) || e.button !== 0 || t.closest(NO_BAND) || document.documentElement.dataset.login === "pending") {
        if (e.button === 0) setSelected(new Set());
        return;
      }
      e.preventDefault();
      (document.activeElement as HTMLElement | null)?.blur?.();
      const base = e.ctrlKey || e.metaKey ? new Set(selectedRef.current) : new Set<string>();
      setSelected(base);
      const x0 = e.clientX;
      const y0 = e.clientY;
      const rects = Array.from(layer.current?.querySelectorAll<HTMLElement>("[data-href]") ?? []).map((el) => ({
        href: el.dataset.href!,
        r: el.getBoundingClientRect(),
      }));
      const move = (ev: PointerEvent) => {
        const x = Math.min(x0, ev.clientX);
        const y = Math.min(y0, ev.clientY);
        const w = Math.abs(ev.clientX - x0);
        const h = Math.abs(ev.clientY - y0);
        setBand({ x, y, w, h });
        const next = new Set(base);
        for (const { href, r } of rects) if (r.right > x && r.left < x + w && r.bottom > y && r.top < y + h) next.add(href);
        setSelected(next);
      };
      const up = () => {
        setBand(null);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const onIconPointerDown = (e: React.PointerEvent<HTMLAnchorElement>, href: string) => {
    if (!isMouse(e) || e.button !== 0) return;
    if (e.ctrlKey || e.metaKey) {
      const next = new Set(selected);
      if (next.has(href)) next.delete(href);
      else next.add(href);
      setSelected(next);
      return;
    }
    const group = selected.has(href) ? selected : new Set([href]);
    setSelected(group);

    const x0 = e.clientX;
    const y0 = e.clientY;
    let moved = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x0;
      const dy = ev.clientY - y0;
      if (!moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      moved = true;
      setDrag({ dx, dy });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      if (!moved) return;
      suppressClick.current = true;
      setDrag(null);
      const dc = Math.round((ev.clientX - x0) / CELL_W);
      const dr = Math.round((ev.clientY - y0) / CELL_H);
      const next: Record<string, Cell> = { ...placed };
      group.forEach((h) => (next[h] = { c: placed[h].c + dc, r: placed[h].r + dr }));
      // Icons that stayed keep their cells; moved ones take the closest free spot.
      const stay = ITEMS.map((i) => i.href).filter((h) => !group.has(h));
      save(resolve(next, size.cols, size.rows, stay));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const onIconClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.preventDefault();
      return;
    }
    if (!isMouse(e.nativeEvent as PointerEvent) || e.button !== 0) return;
    // Mouse: a single click only selects (done on pointerdown); the second
    // click of a double click goes through and opens the link.
    if (e.ctrlKey || e.metaKey || e.detail < 2) e.preventDefault();
  };

  return (
    <div ref={layer} className="desk-layer hidden lg:block">
      <nav aria-label="Íconos del escritorio">
        <ul className="m-0 list-none p-0">
          {ITEMS.map((it) => {
            const cell = placed[it.href];
            const isSel = selected.has(it.href);
            const dragging = drag && isSel;
            return (
              <li
                key={it.href}
                className={`desk-slot ${dragging ? "is-dragging" : ""}`}
                style={{
                  left: PAD_X + cell.c * CELL_W,
                  top: PAD_Y + cell.r * CELL_H,
                  transform: dragging ? `translate(${drag.dx}px, ${drag.dy}px)` : undefined,
                  visibility: cells === null ? "hidden" : undefined,
                }}
              >
                <IconLink
                  it={it}
                  data-href={it.href}
                  className={`desk-icon ${isSel ? "is-selected" : ""}`}
                  onPointerDown={(e) => onIconPointerDown(e, it.href)}
                  onClick={onIconClick}
                />
              </li>
            );
          })}
        </ul>
      </nav>
      {band && <div className="desk-band" style={{ left: band.x, top: band.y, width: band.w, height: band.h }} />}
    </div>
  );
}

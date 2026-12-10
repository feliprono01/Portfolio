"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon, { type IconName } from "./Icon";
import { SECTIONS } from "@/content/sections";

const ROOT = "C:\\Felipe";
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/**
 * A working address bar: type a folder ("proyectos", "C:\Felipe\Contacto",
 * "/formacion") and press Ir/Enter. Unknown paths land on the XP-style 404.
 */
export default function AddressBar({ folder, icon }: { folder: string; icon: IconName }) {
  const router = useRouter();
  const initial = `${ROOT}\\${folder}`;
  const [value, setValue] = useState(initial);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const last = fold(value.replace(/[\\/]+$/, "").split(/[\\/]/).pop() ?? "");
    if (!last || last === "c:" || last === "felipe" || last === "escritorio") return router.push("/");
    const hit = SECTIONS.find((s) => fold(s.folder) === last || s.path.slice(1) === last || fold(s.label) === last);
    router.push(hit ? hit.path : `/${encodeURIComponent(last)}`);
  };

  return (
    <form className="xp-address" onSubmit={go} role="search" aria-label="Barra de dirección">
      <label htmlFor="xp-address-input" className="text-xp-muted max-sm:hidden">
        Dirección
      </label>
      <div className="xp-address-field">
        <Icon name={icon} size={16} />
        <input
          id="xp-address-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          spellCheck={false}
          autoComplete="off"
          aria-label="Dirección"
        />
      </div>
      <button type="submit" className="xp-go">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <rect x="1" y="1" width="18" height="18" rx="3" fill="#3fa63a" stroke="#22701e" />
          <path d="M5 10h9M10 6l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Ir
      </button>
    </form>
  );
}

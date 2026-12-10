"use client";

import { useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";
import { PROFILE } from "@/content/profile";

export const LOGIN_KEY = "pronoxp:logged-in";

type Phase = "boot" | "login" | "leaving" | "done";

/**
 * Startup sequence, once per browser session: black boot screen with the
 * marching progress bar, then the blue welcome screen. A pre-paint script in
 * the layout sets html[data-login="pending"] so nothing flashes for returning
 * visitors; crawlers and no-JS visitors never see it at all.
 */
export default function LoginScreen() {
  const [phase, setPhase] = useState<Phase>("done");
  const userBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.login !== "pending") return;
    setPhase("boot");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setPhase((p) => (p === "boot" ? "login" : p)), reduced ? 900 : 3200);
    return () => window.clearTimeout(t);
  }, []);

  // Any key or click skips the boot screen.
  useEffect(() => {
    if (phase !== "boot") return;
    const skip = () => setPhase("login");
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "login") requestAnimationFrame(() => userBtn.current?.focus());
  }, [phase]);

  if (phase === "done") return null;

  const enter = () => {
    try {
      sessionStorage.setItem(LOGIN_KEY, "1");
    } catch {}
    setPhase("leaving");
    window.setTimeout(() => {
      delete document.documentElement.dataset.login;
      setPhase("done");
      document.getElementById("contenido")?.focus({ preventScroll: true });
    }, 450);
  };

  if (phase === "boot") {
    return (
      <div className="boot" role="status" aria-label="Iniciando Prono XP">
        <div className="boot-center">
          <BrandMark size={150} id="boot-mark" />
          <p className="boot-word">
            <span>Felipe Prono</span>
            <sup>xp</sup>
          </p>
          <p className="boot-sub">Desarrollador Full Stack</p>
          <div className="boot-bar" aria-hidden="true">
            <span />
          </div>
        </div>
        <p className="boot-hint">
          Para una mejor experiencia
          <br />
          usá pantalla completa (F11)
        </p>
        <p className="boot-brand">
          Portfolio<sup>®</sup>
        </p>
        <p className="boot-copy">© 2026 Felipe Prono</p>
      </div>
    );
  }

  return (
    <div className={`login ${phase === "leaving" ? "login--leaving" : ""}`} role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div className="login-band login-band--top" />
      <div className="login-main">
        <div className="login-brand">
          <BrandMark size={84} id="login-mark" />
          <p className="m-0 font-title text-[34px] font-bold italic leading-none [text-shadow:1px_1px_2px_#1a3a8a]">
            Felipe Prono<sup className="ml-1 text-[18px] text-[#ff8c2b]">xp</sup>
          </p>
          <p className="m-0 mt-1 text-[14px] italic">Desarrollador Full Stack</p>
          <p id="login-title" className="m-0 mt-8 text-[15px]">
            Para comenzar, hacé clic en tu usuario
          </p>
        </div>
        <div className="login-divider" aria-hidden="true" />
        <div className="login-users">
          <button ref={userBtn} type="button" className="login-user" onClick={enter}>
            <span className="avatar h-16 w-16 text-2xl">{PROFILE.initials}</span>
            <span className="text-left">
              <span className="block text-[22px]">{PROFILE.name}</span>
              <span className="block text-[13px] text-[#dbe7ff]">{PROFILE.role}</span>
            </span>
          </button>
        </div>
      </div>
      <div className="login-band login-band--bottom">
        <button type="button" className="login-skip" onClick={enter}>
          Entrar directamente
        </button>
        <p className="m-0 text-right text-[13px] max-sm:hidden">
          Después de iniciar sesión, el sistema es tuyo para explorar.
        </p>
      </div>
    </div>
  );
}

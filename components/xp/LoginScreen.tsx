"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";
import { PROFILE } from "@/content/profile";
import { onCommand, sendCommand } from "@/lib/shell";
import { play, preloadSounds } from "@/lib/sound";

export const LOGIN_KEY = "pronoxp:logged-in";

type Phase = "boot" | "login" | "leaving" | "done" | "status" | "off";

/**
 * Session screens: boot → welcome/login → desktop, once per browser session,
 * plus log off / restart / turn off from the Start menu. A pre-paint script in
 * the layout sets html[data-login="pending"] so nothing flashes for returning
 * visitors; crawlers and no-JS visitors never see any of it.
 */
export default function LoginScreen() {
  const [phase, setPhase] = useState<Phase>("done");
  const [status, setStatus] = useState("");
  const userBtn = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const boot = useCallback(() => {
    document.documentElement.dataset.login = "pending";
    setPhase("boot");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    later(() => setPhase((p) => (p === "boot" ? "login" : p)), reduced ? 900 : 3200);
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.login === "pending") boot();
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, [boot]);

  // Start-menu commands.
  useEffect(
    () =>
      onCommand((cmd) => {
        if (cmd === "logoff") {
          play("logoff");
          document.documentElement.dataset.login = "pending";
          setStatus("Cerrando sesión…");
          setPhase("status");
          later(() => setPhase("login"), 1800);
        } else if (cmd === "restart") {
          play("shutdown");
          document.documentElement.dataset.login = "pending";
          setStatus("Reiniciando…");
          setPhase("status");
          later(boot, 2600);
        } else if (cmd === "shutdown") {
          play("shutdown");
          document.documentElement.dataset.login = "pending";
          setStatus("Apagando el equipo…");
          setPhase("status");
          later(() => setPhase("off"), 2600);
        }
      }),
    [boot],
  );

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
    if (phase !== "login" && phase !== "boot") return;
    // Warm up audio on the first gesture so the startup sound is instant.
    const warm = () => preloadSounds();
    window.addEventListener("pointerdown", warm, { once: true });
    window.addEventListener("keydown", warm, { once: true });
    return () => {
      window.removeEventListener("pointerdown", warm);
      window.removeEventListener("keydown", warm);
    };
  }, [phase]);

  if (phase === "done") return null;

  const enter = () => {
    try {
      sessionStorage.setItem(LOGIN_KEY, "1");
    } catch {}
    play("startup");
    setPhase("leaving");
    later(() => {
      delete document.documentElement.dataset.login;
      setPhase("done");
      document.getElementById("contenido")?.focus({ preventScroll: true });
    }, 450);
    later(() => sendCommand("welcome-tips"), 2200);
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

  if (phase === "off") {
    return (
      <div className="boot" role="dialog" aria-modal="true" aria-label="Equipo apagado">
        <div className="boot-center gap-6 text-center">
          <p className="m-0 font-title text-[22px] text-[#ffb347]">Ya podés cerrar esta pestaña de forma segura.</p>
          <button type="button" className="xp-btn" autoFocus onClick={boot}>
            Encender
          </button>
        </div>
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
            {phase === "status" ? status : "Para comenzar, hacé clic en tu usuario"}
          </p>
        </div>
        <div className="login-divider" aria-hidden="true" />
        <div className="login-users">
          {phase !== "status" && (
            <button ref={userBtn} type="button" className="login-user" onClick={enter}>
              <span className="avatar h-16 w-16 text-2xl">{PROFILE.initials}</span>
              <span className="text-left">
                <span className="block text-[22px]">{PROFILE.name}</span>
                <span className="block text-[13px] text-[#dbe7ff]">{PROFILE.role}</span>
              </span>
            </button>
          )}
        </div>
      </div>
      <div className="login-band login-band--bottom">
        {phase !== "status" ? (
          <button type="button" className="login-skip" onClick={enter}>
            Entrar directamente
          </button>
        ) : (
          <span />
        )}
        <p className="m-0 text-right text-[13px] max-sm:hidden">Después de iniciar sesión, el sistema es tuyo para explorar.</p>
      </div>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny shared state for the desktop shell: which windows are open,
 * minimised or closed, plus a few cross-component commands (log off,
 * restart, show display properties…). No dependency, no provider.
 */
export type WinState = "open" | "minimized" | "closed";
export const WELCOME = "welcome";
const WELCOME_KEY = "pronoxp:welcome-closed";

const states = new Map<string, WinState>();
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export function getWin(key: string): WinState {
  if (!states.has(key) && key === WELCOME && typeof document !== "undefined") {
    if (document.documentElement.dataset.welcome === "closed") return "closed";
  }
  return states.get(key) ?? "open";
}

export function setWin(key: string, s: WinState) {
  states.set(key, s);
  if (key === WELCOME) {
    try {
      if (s === "closed") sessionStorage.setItem(WELCOME_KEY, "1");
      else sessionStorage.removeItem(WELCOME_KEY);
    } catch {}
    if (s === "closed") document.documentElement.dataset.welcome = "closed";
    else delete document.documentElement.dataset.welcome;
  }
  emit();
}

export function useWin(key: string): WinState {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => {
        subs.delete(cb);
      };
    },
    () => getWin(key),
    () => "open",
  );
}

export type ShellCommand = "logoff" | "restart" | "shutdown" | "display" | "welcome-tips" | "arrange-icons";

export function sendCommand(cmd: ShellCommand) {
  window.dispatchEvent(new CustomEvent<ShellCommand>("pronoxp:command", { detail: cmd }));
}

export function onCommand(fn: (cmd: ShellCommand) => void) {
  const h = (e: Event) => fn((e as CustomEvent<ShellCommand>).detail);
  window.addEventListener("pronoxp:command", h);
  return () => window.removeEventListener("pronoxp:command", h);
}

"use client";

import { useState } from "react";
import Icon from "./Icon";
import { PROFILE } from "@/content/profile";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const FIELDS = [
  { name: "name", label: "De:", placeholder: "Tu nombre", type: "text", autoComplete: "name", min: 2 },
  { name: "email", label: "Responder a:", placeholder: "tu@email.com", type: "email", autoComplete: "email", min: 3 },
  { name: "subject", label: "Asunto:", placeholder: "¿De qué se trata?", type: "text", autoComplete: "off", min: 3 },
] as const;

/** "New message" compose window, posting to /api/contact. */
export default function ComposeForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "No se pudo enviar el mensaje.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "No se pudo enviar el mensaje." });
    }
  }

  const sending = status.kind === "sending";

  return (
    <div className="xp-window self-start !border-[#7f9db9] !shadow-none">
      <div className="xp-titlebar !h-[28px] !text-[13px]">
        <Icon name="mail" size={16} />
        <h2 className="flex-1">Mensaje nuevo</h2>
      </div>

      <form onSubmit={onSubmit} noValidate={false}>
        <div className="xp-toolbar">
          <button type="submit" className="xp-tool cursor-pointer bg-transparent font-[inherit]" disabled={sending}>
            <Icon name="send" size={24} />
            {sending ? "Enviando…" : "Enviar"}
          </button>
        </div>

        <div className="grid gap-2 border-b border-xp-line p-3">
          <div className="grid grid-cols-[110px_1fr] items-center gap-2 max-sm:grid-cols-1 max-sm:gap-1">
            <span className="text-[14px] text-xp-muted" id="to-label">Para:</span>
            <span className="xp-field !min-h-0 bg-[#f4f3ee] !py-1.5 text-[14.5px]" aria-labelledby="to-label">
              {PROFILE.name} &lt;{PROFILE.email}&gt;
            </span>
          </div>
          {FIELDS.map((f) => (
            <div key={f.name} className="grid grid-cols-[110px_1fr] items-center gap-2 max-sm:grid-cols-1 max-sm:gap-1">
              <label htmlFor={`f-${f.name}`} className="text-[14px] text-xp-muted">
                {f.label}
              </label>
              <input
                id={`f-${f.name}`}
                name={f.name}
                type={f.type}
                required
                minLength={f.min}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                className="xp-field"
              />
            </div>
          ))}
        </div>

        <div className="bg-white p-3">
          <label htmlFor="f-message" className="sr-only">
            Mensaje
          </label>
          <textarea
            id="f-message"
            name="message"
            required
            minLength={10}
            rows={9}
            placeholder="Escribí tu mensaje…"
            className="xp-field resize-y"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 min-h-[24px] text-[14px]" role="status" aria-live="polite">
              {status.kind === "sent" && (
                <span className="inline-flex items-center gap-2 font-bold text-[#1e6b1a]">
                  <Icon name="check" size={20} /> Mensaje enviado. Te respondo a la brevedad.
                </span>
              )}
              {status.kind === "error" && (
                <span className="inline-flex items-center gap-2 font-bold text-[#a01b10]">
                  <Icon name="error" size={20} /> {status.message} También podés escribir a {PROFILE.email}.
                </span>
              )}
            </p>
            <button type="submit" className="xp-btn xp-btn--default" disabled={sending}>
              <Icon name="send" size={20} />
              {sending ? "Enviando…" : "Enviar"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

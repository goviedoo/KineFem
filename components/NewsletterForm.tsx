"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [accept, setAccept] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    if (!accept) {
      setStatus("error");
      setMessage("Marca la casilla para aceptar recibir novedades por correo.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent: accept }),
      });
      const data = (await res.json()) as { ok?: boolean; already?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "No pudimos completar la suscripción.");
      setStatus("ok");
      setMessage(
        data.already
          ? "Este correo ya estaba suscrito. ¡Gracias por seguir con nosotros!"
          : "¡Listo! Te suscribiste. Pronto recibirás novedades de KineFem."
      );
      setEmail("");
      setAccept(false);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "No pudimos completar la suscripción.");
    }
  }

  return (
    <form className="nl-form" onSubmit={submit} noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />
      <label htmlFor="nl-email" className="sr">
        Tu correo electrónico
      </label>
      <input
        id="nl-email"
        type="email"
        name="email"
        placeholder="Tu correo"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-describedby="nl-msg"
      />
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Suscribirme"}
      </button>
      <label className="nl-ok">
        <input type="checkbox" name="consent" checked={accept} onChange={(e) => setAccept(e.target.checked)} required />
        <span>
          Acepto recibir novedades de KineFem por correo y puedo darme de baja cuando quiera.{" "}
          <a href="/privacidad">Privacidad</a>
        </span>
      </label>
      {status === "ok" && (
        <p className="nl-msg" id="nl-msg" role="status">
          {message}
        </p>
      )}
      {status === "error" && (
        <p className="nl-msg" id="nl-msg" role="alert" style={{ color: "#ffd3da" }}>
          {message}
        </p>
      )}
    </form>
  );
}

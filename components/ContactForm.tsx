"use client";

import { useState } from "react";
import { WHATSAPP_URL } from "@/lib/site-config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", website: "", consent: false });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setMsg("");
    if (form.name.trim().length < 2) return fail("Ingresa tu nombre.");
    if (!EMAIL_RE.test(form.email.trim())) return fail("Ingresa un correo electrónico válido.");
    if (form.message.trim().length < 10) return fail("Cuéntanos un poco más en tu mensaje (mínimo 10 caracteres).");
    if (!form.consent) return fail("Para enviar tu consulta necesitas aceptar el uso de tus datos.");

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          website: form.website,
          consent: form.consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "No pudimos enviar tu consulta. Intenta por WhatsApp.");
      setStatus("ok");
      setForm({ name: "", email: "", phone: "", message: "", website: "", consent: false });
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "No pudimos enviar tu consulta. Intenta por WhatsApp.");
    }
  }

  function fail(text: string) {
    setStatus("error");
    setMsg(text);
  }

  if (status === "ok") {
    return (
      <div className="kf-contact-form" role="status">
        <p className="kf-form-notice">
          <strong>¡Gracias! Recibimos tu mensaje.</strong> Te responderemos por correo o WhatsApp a la brevedad, dentro del horario de
          atención.
        </p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
        <p className="kf-form-help" style={{ marginTop: 10 }}>
          Si necesitas una respuesta más rápida, escríbenos por{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--violet)", textDecoration: "underline" }}>
            WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="kf-contact-form" onSubmit={submit} noValidate>
      <label className="kf-honeypot" aria-hidden="true">
        No completar
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </label>

      <div className="kf-form-grid">
        <label>
          Nombre *
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Nombre y apellido"
          />
        </label>
        <label>
          Correo electrónico *
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={160}
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="tucorreo@ejemplo.cl"
          />
        </label>
      </div>

      <label>
        Teléfono / WhatsApp <span style={{ fontWeight: 400, color: "var(--text)" }}>(opcional)</span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={30}
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="+56 9 1234 5678"
        />
      </label>

      <label>
        Mensaje *
        <textarea
          name="message"
          maxLength={2000}
          required
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Cuéntanos en qué te podemos ayudar: tratamiento de interés, modalidad preferida, horario, etc."
        />
      </label>

      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontWeight: 400, fontSize: 13.5, lineHeight: 1.5, marginBottom: 12 }}>
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => update("consent", e.target.checked)}
          style={{ width: 16, height: 16, marginTop: 3, flex: "none", accentColor: "var(--violet)" }}
          required
        />
        <span>
          Autorizo a KineFem Chile a usar mis datos para responder esta consulta, según la{" "}
          <a href="/privacidad" style={{ color: "var(--violet)", textDecoration: "underline" }}>
            política de privacidad
          </a>
          .
        </span>
      </label>

      <p className="kf-form-help">
        Evita incluir diagnósticos, exámenes u otros antecedentes de salud sensibles. Este formulario no atiende urgencias.
      </p>

      {status === "error" && msg ? (
        <p role="alert" style={{ background: "#fdf0f2", border: "1px solid #f3c6cf", color: "#9a1c33", borderRadius: 12, padding: "10px 14px", fontSize: 14, margin: "0 0 12px" }}>
          {msg}
        </p>
      ) : null}

      <button type="submit" className="btn" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Enviar por correo"}
      </button>
      <a className="btn btn-outline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        Escribir por WhatsApp
      </a>
    </form>
  );
}

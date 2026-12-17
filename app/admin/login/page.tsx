"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/admin/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; mustChangePassword?: boolean };
      if (!res.ok) {
        setError(data.error || "No pudimos iniciar sesión.");
        return;
      }
      if (data.mustChangePassword) router.push("/admin/cambiar-password");
      else router.push("/admin/agendamientos");
      router.refresh();
    } catch {
      setError("No pudimos conectar con el servidor. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="adm-login">
      <div className="box">
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <img
            src="/images/site/icono.png"
            alt="KineFem Chile"
            width={54}
            height={54}
            style={{ margin: "0 auto 10px", borderRadius: 16 }}
          />
          <h1>Panel de gestión</h1>
          <p>KineFem Chile · Acceso administrador</p>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="adm-user">Usuario</label>
          <input
            id="adm-user"
            type="text"
            autoComplete="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            placeholder="Usuario"
            required
          />
          <label htmlFor="adm-pass">Contraseña</label>
          <input
            id="adm-pass"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            required
          />
          {error ? (
            <p className="err" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Ingresando…" : "Ingresar"}
          </button>
          <p style={{ textAlign: "center", fontSize: 13, margin: "16px 0 0", color: "var(--text)" }}>
            <Link href="/" style={{ color: "var(--violet)", textDecoration: "underline" }}>
              Volver al sitio
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

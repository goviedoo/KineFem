"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/AdminLayout";

export default function CambiarPasswordPage() {
  const router = useRouter();
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk("");
    if (form.next !== form.confirm) {
      setError("La nueva contraseña y su confirmación no coinciden.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/admin/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: form.current, newPassword: form.next }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "No se pudo actualizar la contraseña.");
        return;
      }
      setOk("Contraseña actualizada. Redirigiendo al panel…");
      window.setTimeout(() => {
        router.push("/admin/agendamientos");
        router.refresh();
      }, 1100);
    } catch {
      setError("No pudimos conectar con el servidor. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="adm-top">
        <div>
          <h1>Cambiar contraseña</h1>
          <p>Mínimo 10 caracteres, con al menos una mayúscula, una minúscula y un número.</p>
        </div>
      </div>
      <div className="adm-card" style={{ maxWidth: 480 }}>
        <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
          <div>
            <label htmlFor="cp-current" style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--title)", marginBottom: 5 }}>
              Contraseña actual
            </label>
            <input
              id="cp-current"
              type="password"
              autoComplete="current-password"
              value={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.value })}
              required
              style={{ width: "100%", border: "1px solid #d9cbee", borderRadius: 12, padding: "10px 14px", font: "inherit", fontSize: 15, background: "var(--lila-1)", color: "var(--title)" }}
            />
          </div>
          <div>
            <label htmlFor="cp-next" style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--title)", marginBottom: 5 }}>
              Nueva contraseña
            </label>
            <input
              id="cp-next"
              type="password"
              autoComplete="new-password"
              value={form.next}
              onChange={(e) => setForm({ ...form, next: e.target.value })}
              required
              style={{ width: "100%", border: "1px solid #d9cbee", borderRadius: 12, padding: "10px 14px", font: "inherit", fontSize: 15, background: "var(--lila-1)", color: "var(--title)" }}
            />
          </div>
          <div>
            <label htmlFor="cp-confirm" style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--title)", marginBottom: 5 }}>
              Confirmar nueva contraseña
            </label>
            <input
              id="cp-confirm"
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              required
              style={{ width: "100%", border: "1px solid #d9cbee", borderRadius: 12, padding: "10px 14px", font: "inherit", fontSize: 15, background: "var(--lila-1)", color: "var(--title)" }}
            />
          </div>
          {error ? (
            <p role="alert" style={{ background: "#fdf0f2", border: "1px solid #f3c6cf", color: "#9a1c33", borderRadius: 12, padding: "10px 13px", fontSize: 14, margin: 0 }}>
              {error}
            </p>
          ) : null}
          {ok ? (
            <p role="status" style={{ background: "#edf9f5", border: "1px solid #bfe6d8", color: "#145c4b", borderRadius: 12, padding: "10px 13px", fontSize: 14, margin: 0 }}>
              {ok}
            </p>
          ) : null}
          <button type="submit" className="btn" disabled={loading} style={{ justifyContent: "center" }}>
            {loading ? "Guardando…" : "Actualizar contraseña"}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

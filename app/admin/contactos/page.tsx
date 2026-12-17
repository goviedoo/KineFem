"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/AdminLayout";

type Contact = { id: string; name: string; email: string; phone?: string | null; message: string; source: string; createdAt: string };

export default function AdminContactosPage() {
  const router = useRouter();
  const [data, setData] = useState<Contact[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/contact", { cache: "no-store" });
        if (res.status === 401) {
          router.push("/admin/login");
          return;
        }
        const json = (await res.json()) as Contact[] | { error?: string };
        if (!Array.isArray(json)) throw new Error(json.error || "No se pudieron cargar los contactos.");
        setData(json);
      } catch (e) {
        setError(e instanceof Error ? e.message : "No se pudieron cargar los contactos.");
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  const filtered = useMemo(
    () => data.filter((c) => !q || `${c.name} ${c.email} ${c.phone ?? ""} ${c.message}`.toLowerCase().includes(q.toLowerCase())),
    [data, q]
  );

  function exportCSV() {
    const headers = ["id", "name", "email", "phone", "message", "source", "createdAt"];
    const rows = filtered.map((c) => headers.map((h) => `"${String((c as unknown as Record<string, unknown>)[h] ?? "").replace(/"/g, '""')}"`).join(","));
    const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contactos-kinefem-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminLayout>
      <div className="adm-top">
        <div>
          <h1>Contactos</h1>
          <p>Mensajes recibidos desde el formulario de contacto del sitio.</p>
        </div>
        <button type="button" className="adm-btn pri" onClick={exportCSV} disabled={filtered.length === 0}>
          Exportar CSV
        </button>
      </div>

      <div className="adm-card" style={{ marginBottom: 16 }}>
        <input
          placeholder="Buscar nombre, email, teléfono o mensaje"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar contactos"
          style={{ width: "100%", border: "1px solid #d9cbee", borderRadius: 12, padding: "9px 13px", font: "inherit", fontSize: 14.5, background: "#fff", color: "var(--title)" }}
        />
      </div>

      {error ? (
        <p role="alert" style={{ background: "#fdf0f2", border: "1px solid #f3c6cf", color: "#9a1c33", borderRadius: 12, padding: "10px 14px", fontSize: 14, margin: "0 0 14px" }}>
          {error}
        </p>
      ) : null}

      <div className="adm-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading || filtered.length === 0 ? (
          <p className="adm-empty">
            {loading ? "Cargando…" : data.length === 0 ? "Aún no hay mensajes de contacto." : "Sin resultados para tu búsqueda."}
          </p>
        ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Persona</th>
                <th>Mensaje</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                  <tr key={c.id}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {new Date(c.createdAt).toLocaleDateString("es-CL")}
                      <small>{new Date(c.createdAt).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })}</small>
                    </td>
                    <td>
                      <strong>{c.name}</strong>
                      <small>
                        <a href={`mailto:${c.email}`}>{c.email}</a>
                      </small>
                      {c.phone ? <small>{c.phone}</small> : null}
                    </td>
                    <td style={{ whiteSpace: "pre-wrap", maxWidth: 460 }}>{c.message}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </AdminLayout>
  );
}

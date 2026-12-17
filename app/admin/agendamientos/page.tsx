"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/AdminLayout";
import { BOOKING_MODALITIES, BOOKING_SERVICES } from "@/lib/services";

type Appt = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  modality: string;
  comuna?: string | null;
  message?: string | null;
  status: string;
  notes?: string | null;
  googleEventId?: string | null;
  createdAt: string;
};

const STATUS_LABEL: Record<string, string> = { pending: "Pendiente", confirmed: "Confirmada", cancelled: "Cancelada" };

export default function AdminAgendamientosPage() {
  const router = useRouter();
  const [all, setAll] = useState<Appt[]>([]);
  const [filter, setFilter] = useState({ q: "", status: "", service: "", date: "" });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const load = useCallback(async (date: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (date) params.set("date", date);
      const res = await fetch(`/api/agendamiento?${params.toString()}`, { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = (await res.json()) as Appt[];
      setAll(Array.isArray(json) ? json : []);
    } catch {
      setAll([]);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void load(filter.date);
  }, [filter.date, load]);

  const data = useMemo(() => {
    let filtered = all;
    if (filter.q) {
      const q = filter.q.toLowerCase();
      filtered = filtered.filter((a) => `${a.name} ${a.email} ${a.phone} ${a.service} ${a.modality} ${a.comuna ?? ""}`.toLowerCase().includes(q));
    }
    if (filter.status) filtered = filtered.filter((a) => a.status === filter.status);
    if (filter.service) filtered = filtered.filter((a) => a.service === filter.service);
    return filtered;
  }, [all, filter.q, filter.status, filter.service]);

  const counts = useMemo(
    () => ({
      pending: all.filter((a) => a.status === "pending").length,
      confirmed: all.filter((a) => a.status === "confirmed").length,
      cancelled: all.filter((a) => a.status === "cancelled").length,
    }),
    [all]
  );

  async function updateStatus(appt: Appt, status: string) {
    let notes = appt.notes ?? "";
    if (status === "cancelled") {
      const input = window.prompt("Motivo o nota de cancelación (opcional):", notes);
      if (input === null) return;
      notes = input;
    }
    setBusyId(appt.id);
    setNotice("");
    try {
      const res = await fetch(`/api/admin/agendamientos/${appt.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "No se pudo actualizar");
      setNotice(
        status === "confirmed"
          ? `Hora de ${appt.name} confirmada. Se envió el correo de confirmación y el evento quedó en Google Calendar.`
          : status === "cancelled"
            ? `Hora de ${appt.name} cancelada. El bloque se liberó en la agenda.`
            : `Hora de ${appt.name} marcada como pendiente.`
      );
      await load(filter.date);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "No se pudo actualizar el agendamiento.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(appt: Appt) {
    if (!window.confirm(`¿Eliminar definitivamente la solicitud de ${appt.name} del ${appt.date} ${appt.time}?`)) return;
    setBusyId(appt.id);
    setNotice("");
    try {
      const res = await fetch(`/api/admin/agendamientos/${appt.id}`, { method: "DELETE" });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "No se pudo eliminar");
      setNotice("Agendamiento eliminado.");
      await load(filter.date);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "No se pudo eliminar el agendamiento.");
    } finally {
      setBusyId(null);
    }
  }

  function exportCSV() {
    const headers = ["id", "name", "email", "phone", "date", "time", "service", "modality", "comuna", "status", "notes", "message", "createdAt"];
    const rows = data.map((a) => headers.map((h) => `"${String((a as unknown as Record<string, unknown>)[h] ?? "").replace(/"/g, '""')}"`).join(","));
    const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `agendamientos-kinefem-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminLayout>
      <div className="adm-top">
        <div>
          <h1>Agendamientos</h1>
          <p>
            {all.length} {all.length === 1 ? "solicitud" : "solicitudes"} · {counts.pending} {counts.pending === 1 ? "pendiente" : "pendientes"} ·{" "}
            {counts.confirmed} {counts.confirmed === 1 ? "confirmada" : "confirmadas"} · {counts.cancelled}{" "}
            {counts.cancelled === 1 ? "cancelada" : "canceladas"}
          </p>
        </div>
        <button type="button" className="adm-btn pri" onClick={exportCSV} disabled={data.length === 0}>
          Exportar CSV
        </button>
      </div>

      <div className="adm-card" style={{ marginBottom: 16 }}>
        <div className="adm-filters" style={{ marginBottom: 0 }}>
          <input
            placeholder="Buscar nombre, email, teléfono o tratamiento"
            value={filter.q}
            onChange={(e) => setFilter({ ...filter, q: e.target.value })}
            style={{ flex: "1 1 260px" }}
            aria-label="Buscar agendamientos"
          />
          <input
            type="date"
            value={filter.date}
            onChange={(e) => setFilter({ ...filter, date: e.target.value })}
            aria-label="Filtrar por fecha"
          />
          <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} aria-label="Filtrar por estado">
            <option value="">Todos los estados</option>
            <option value="pending">Pendientes</option>
            <option value="confirmed">Confirmadas</option>
            <option value="cancelled">Canceladas</option>
          </select>
          <select value={filter.service} onChange={(e) => setFilter({ ...filter, service: e.target.value })} aria-label="Filtrar por tratamiento">
            <option value="">Todos los tratamientos</option>
            {BOOKING_SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {(filter.q || filter.date || filter.status || filter.service) && (
            <button type="button" className="adm-btn" onClick={() => setFilter({ q: "", status: "", service: "", date: "" })}>
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {notice ? (
        <p
          role="status"
          style={{
            background: "#edf9f5",
            border: "1px solid #bfe6d8",
            color: "#145c4b",
            borderRadius: 12,
            padding: "10px 14px",
            fontSize: 14,
            margin: "0 0 14px",
          }}
        >
          {notice}
        </p>
      ) : null}

      <div className="adm-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading || data.length === 0 ? (
          <p className="adm-empty">
            {loading ? "Cargando…" : "No hay agendamientos para los filtros seleccionados."}
          </p>
        ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Paciente</th>
                <th>Tratamiento y modalidad</th>
                <th>Estado</th>
                <th style={{ textAlign: "right" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.date}</strong>
                      <small>{a.time} hrs · 60 min</small>
                      {a.googleEventId ? <small style={{ color: "var(--teal)" }}>En Google Calendar</small> : null}
                    </td>
                    <td>
                      <strong>{a.name}</strong>
                      <small>
                        <a href={`mailto:${a.email}`}>{a.email}</a>
                      </small>
                      <small>
                        <a href={`https://wa.me/${a.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                          {a.phone}
                        </a>
                      </small>
                    </td>
                    <td>
                      {a.service}
                      <small>
                        {a.modality}
                        {a.comuna ? ` · ${a.comuna}` : ""}
                      </small>
                      {a.message ? <small style={{ whiteSpace: "pre-wrap" }}>“{a.message}”</small> : null}
                      {a.notes ? <small style={{ color: "var(--title)" }}>Nota: {a.notes}</small> : null}
                    </td>
                    <td>
                      <span className={`adm-badge ${a.status}`}>{STATUS_LABEL[a.status] ?? a.status}</span>
                    </td>
                    <td>
                      <div className="adm-actions" style={{ justifyContent: "flex-end" }}>
                        {a.status !== "confirmed" && (
                          <button type="button" className="adm-btn pri" disabled={busyId === a.id} onClick={() => void updateStatus(a, "confirmed")}>
                            Confirmar
                          </button>
                        )}
                        {a.status !== "pending" && (
                          <button type="button" className="adm-btn" disabled={busyId === a.id} onClick={() => void updateStatus(a, "pending")}>
                            Pendiente
                          </button>
                        )}
                        {a.status !== "cancelled" && (
                          <button type="button" className="adm-btn dan" disabled={busyId === a.id} onClick={() => void updateStatus(a, "cancelled")}>
                            Cancelar
                          </button>
                        )}
                        <button type="button" className="adm-btn dan" disabled={busyId === a.id} onClick={() => void remove(a)}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        )}
      </div>

      <p style={{ fontSize: 13, marginTop: 14, color: "var(--text)" }}>
        Al confirmar se envía el correo al paciente y se crea el evento en Google Calendar si aún no existe. Al cancelar se libera el bloque en la
        agenda. Modalidades configuradas: {BOOKING_MODALITIES.join(" · ")}.
      </p>
    </AdminLayout>
  );
}

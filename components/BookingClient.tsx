"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { BOOKING_MODALITIES, BOOKING_SERVICES, EVALUATION_OPTION } from "@/lib/services";
import {
  addDaysStr,
  chileTodayStr,
  formatDateEs,
  isSlotPast,
  pad2,
  slotsForDate,
  weekdayOf,
} from "@/lib/scheduling";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";

type DayBusy = { busy: string[]; dbBusy?: string[]; gBusy?: string[]; allHours?: string[] };
type RangeState = Record<string, DayBusy>;
type BookingResult = {
  id: string;
  date: string;
  time: string;
  service: string;
  modality: string;
  eventLink?: string | null;
};

const RANGE_DAYS = 21;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOW_LABELS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MONTHS_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/** Índice de columna (0 = lunes … 6 = domingo) para una fecha YYYY-MM-DD. */
function colIndex(date: string): number {
  return (weekdayOf(date) + 6) % 7;
}

function slotsLeft(date: string, info: DayBusy | undefined, today: string): number {
  const hours = slotsForDate(date);
  if (hours.length === 0) return 0;
  if (date < today) return 0;
  const busy = info?.busy ?? [];
  return hours.filter((h) => !busy.includes(h) && !isSlotPast(date, h)).length;
}

/** Primer día con cupos disponibles dentro de los próximos RANGE_DAYS días. */
function firstOpenDate(from: string, range: RangeState): string {
  for (let i = 0; i < RANGE_DAYS; i += 1) {
    const d = addDaysStr(from, i);
    if (slotsLeft(d, range[d], from) > 0) return d;
  }
  // Si no hay cupos en el rango, deja el primer día hábil (lunes a sábado).
  for (let i = 0; i < RANGE_DAYS; i += 1) {
    const d = addDaysStr(from, i);
    if (slotsForDate(d).length > 0) return d;
  }
  return from;
}

export function BookingClient({ initialService }: { initialService?: string }) {
  const [todayStr] = useState(() => chileTodayStr());
  const [date, setDate] = useState(() => {
    // Valor inicial seguro para SSR/hidratación; se recalcula cuando llega la disponibilidad.
    let d = chileTodayStr();
    for (let i = 0; i < 14 && slotsForDate(d).length === 0; i += 1) d = addDaysStr(d, 1);
    return d;
  });
  const [time, setTime] = useState("");
  const [range, setRange] = useState<RangeState>({});
  const [rangeLoaded, setRangeLoaded] = useState(false);
  const [nowTick, setNowTick] = useState(0);
  const autoPickedRef = useRef(false);

  const serviceDefault = useMemo(() => {
    if (initialService && (BOOKING_SERVICES as readonly string[]).includes(initialService)) return initialService;
    return BOOKING_SERVICES[0];
  }, [initialService]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: serviceDefault,
    modality: BOOKING_MODALITIES[0] as string,
    comuna: "",
    message: "",
    consent: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "ok">("idle");
  const [msg, setMsg] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const [viewMonth, setViewMonth] = useState(() => {
    const [y, m] = date.split("-").map(Number);
    return { year: y, month: m - 1 };
  });

  const busyDay = range[date];
  const busy = useMemo(() => busyDay?.busy ?? [], [busyDay]);

  // Carga inicial del rango de disponibilidad (una sola consulta a Google + DB).
  const loadRange = useCallback(async () => {
    try {
      const res = await fetch(`/api/calendar/busy?from=${todayStr}&days=${RANGE_DAYS}`, { cache: "no-store" });
      const json = (await res.json()) as { days?: RangeState };
      const days = json.days ?? {};
      setRange(days);
      setRangeLoaded(true);
      if (!autoPickedRef.current) {
        autoPickedRef.current = true;
        setDate((current) => {
          if (slotsLeft(current, days[current], todayStr) > 0) return current;
          const next = firstOpenDate(todayStr, days);
          if (next !== current) {
            const [y, m] = next.split("-").map(Number);
            setViewMonth({ year: y, month: m - 1 });
          }
          return next;
        });
      }
    } catch {
      setRangeLoaded(true);
    }
  }, [todayStr]);

  useEffect(() => {
    void loadRange();
  }, [loadRange]);

  // Refresca el día seleccionado cada 30 s (disponibilidad en tiempo real).
  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      try {
        const res = await fetch(`/api/calendar/busy?date=${date}`, { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as { busy?: string[]; dbBusy?: string[]; gBusy?: string[]; allHours?: string[] };
        if (cancelled) return;
        setRange((prev) => ({
          ...prev,
          [date]: { busy: json.busy ?? [], dbBusy: json.dbBusy, gBusy: json.gBusy, allHours: json.allHours },
        }));
        setNowTick((t) => t + 1);
      } catch {
        /* sin conexión: se mantiene la última disponibilidad conocida */
      }
    };
    void refresh();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, 30000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [date]);

  // Si el horario elegido deja de estar disponible (otra persona lo tomó), lo desmarca.
  useEffect(() => {
    if (time && busy.includes(time)) {
      setTime("");
      setStatus("error");
      setMsg("El horario que habías elegido ya no está disponible. Selecciona otro, por favor.");
    }
  }, [busy, time]);

  const year = viewMonth.year;
  const month = viewMonth.month;
  const firstCol = colIndex(`${year}-${pad2(month + 1)}-01`);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayMonth = { year: Number(todayStr.slice(0, 4)), month: Number(todayStr.slice(5, 7)) - 1 };
  const canGoPrev = year > todayMonth.year || (year === todayMonth.year && month > todayMonth.month);
  const monthCells: Array<{ iso: string; day: number } | null> = [];
  for (let i = 0; i < firstCol; i += 1) monthCells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    const iso = `${year}-${pad2(month + 1)}-${pad2(d)}`;
    monthCells.push({ iso, day: d });
  }

  const allHours = slotsForDate(date);
  // nowTick fuerza re-evaluación periódica de horarios ya pasados.
  void nowTick;
  const isClosedDay = allHours.length === 0;
  const availableSlots = allHours.filter((h) => !busy.includes(h) && !isSlotPast(date, h));
  const isDayFull = !isClosedDay && availableSlots.length === 0;

  function shiftMonth(delta: number) {
    const next = new Date(year, month + delta, 1);
    setViewMonth({ year: next.getFullYear(), month: next.getMonth() });
  }

  function selectDate(iso: string) {
    setDate(iso);
    setTime("");
    setStatus((s) => (s === "error" ? "idle" : s));
    setMsg("");
  }

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setMsg("");
    if (isClosedDay) return fail("Los domingos no tenemos atención. Elige otro día.");
    if (isDayFull) return fail("No quedan horarios disponibles para ese día. Elige otra fecha.");
    if (!time) return fail("Selecciona un horario disponible para tu atención.");
    if (isSlotPast(date, time)) {
      setTime("");
      return fail("Ese horario ya pasó. Elige otro horario disponible.");
    }
    if (busy.includes(time)) {
      setTime("");
      return fail("Ese horario ya no está disponible. Elige otro.");
    }
    if (form.name.trim().length < 2) return fail("Ingresa tu nombre completo.");
    if (!EMAIL_RE.test(form.email.trim())) return fail("Ingresa un correo electrónico válido.");
    if (form.phone.replace(/\D/g, "").length < 8) return fail("Ingresa un teléfono de contacto válido (ej.: +56 9 1234 5678).");
    if (form.modality === "A domicilio" && form.comuna.trim().length < 2) {
      return fail("Indica tu comuna para coordinar la atención a domicilio.");
    }
    if (!form.consent) return fail("Para reservar necesitas aceptar el uso de tus datos según la política de privacidad.");

    setStatus("loading");
    try {
      const res = await fetch("/api/agendamiento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date, time }),
      });
      const data = (await res.json().catch(() => ({}))) as BookingResult & { error?: string; ok?: boolean };
      if (!res.ok || !data.ok) {
        if (res.status === 409) void loadRange();
        setStatus("error");
        setMsg(data.error || "No pudimos registrar tu reserva. Intenta nuevamente o escríbenos por WhatsApp.");
        return;
      }
      setResult({
        id: data.id,
        date: data.date,
        time: data.time,
        service: data.service,
        modality: data.modality,
        eventLink: data.eventLink,
      });
      setStatus("ok");
      void loadRange();
      window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    } catch {
      setStatus("error");
      setMsg("Revisa tu conexión a internet e intenta nuevamente, o escríbenos por WhatsApp.");
    }
  }

  function fail(text: string) {
    setStatus("error");
    setMsg(text);
  }

  function resetForAnother() {
    setResult(null);
    setStatus("idle");
    setMsg("");
    setTime("");
    setForm((f) => ({ ...f, message: "", consent: false }));
    autoPickedRef.current = false;
    void loadRange();
  }

  const summaryDate = formatDateEs(date);
  const todayLabel = todayStr;

  return (
    <div className="bk">
      <div className="wrap">
        <div className="bk-grid">
          {/* Columna izquierda: pasos y datos útiles */}
          <aside style={{ display: "grid", gap: 20 }}>
            <div className="bk-card">
              <h2>Cómo funciona</h2>
              <ol className="bk-steps">
                <li>
                  <b>1</b>
                  <span>
                    <strong>Elige día y horario</strong> en el calendario. Los cupos se actualizan en tiempo real.
                  </span>
                </li>
                <li>
                  <b>2</b>
                  <span>
                    <strong>Selecciona tratamiento y modalidad</strong>: consulta en Providencia, a domicilio u online.
                  </span>
                </li>
                <li>
                  <b>3</b>
                  <span>
                    <strong>Completa tus datos</strong> y envía la solicitud. Recibirás un correo con el detalle.
                  </span>
                </li>
                <li>
                  <b>4</b>
                  <span>
                    <strong>Te confirmamos</strong> por WhatsApp o correo. Cada sesión dura 60 minutos.
                  </span>
                </li>
              </ol>
            </div>

            <div className="bk-card">
              <h3>Horario de atención</h3>
              <div className="bk-hours">
                <span>
                  Lunes a viernes <b>9:00 – 19:00</b>
                </span>
                <span>
                  Sábado <b>9:00 – 18:00</b>
                </span>
                <span>
                  Domingo <b>Cerrado</b>
                </span>
              </div>
              <p className="fine" style={{ marginTop: 12 }}>
                Última sesión del día: 18:00 (lunes a viernes) y 17:00 (sábado). Horarios en hora de Chile.
              </p>
            </div>

            <div className="bk-card">
              <h3>¿Prefieres escribirnos?</h3>
              <div className="bk-contact">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <span className="ic">
                    <Icon name="whatsapp" />
                  </span>
                  WhatsApp {siteConfig.phoneDisplay}
                </a>
                <a href={`mailto:${siteConfig.email}`}>
                  <span className="ic">
                    <Icon name="mail" />
                  </span>
                  {siteConfig.email}
                </a>
                <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <span className="ic">
                    <Icon name="pin" />
                  </span>
                  {siteConfig.address}, {siteConfig.commune}
                </a>
              </div>
              <p className="fine" style={{ marginTop: 12 }}>
                La reserva online no atiende urgencias. Si necesitas atención inmediata, acude a un servicio de urgencia o llama al 131.
              </p>
            </div>
          </aside>

          {/* Columna derecha: calendario + horarios + formulario */}
          <div style={{ display: "grid", gap: 24, minWidth: 0 }}>
            <div className="bk-when">
              <div className="bk-card">
                <div className="bk-cal-head">
                  <p aria-live="polite">
                    {MONTHS_ES[month]} {year}
                  </p>
                  <div className="bk-cal-nav">
                    <button type="button" onClick={() => shiftMonth(-1)} disabled={!canGoPrev} aria-label="Mes anterior">
                      ‹
                    </button>
                    <button type="button" onClick={() => shiftMonth(1)} aria-label="Mes siguiente">
                      ›
                    </button>
                  </div>
                </div>
                <div className="bk-cal-dow" aria-hidden="true">
                  {DOW_LABELS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <div className="bk-cal-days" role="group" aria-label="Selecciona una fecha">
                  {monthCells.map((cell, i) => {
                    if (!cell) return <span key={`empty-${i}`} aria-hidden="true" />;
                    const closed = slotsForDate(cell.iso).length === 0;
                    const isPast = cell.iso < todayStr;
                    const left = rangeLoaded && !isPast && !closed ? slotsLeft(cell.iso, range[cell.iso], todayStr) : null;
                    const isFull = left === 0;
                    const blocked = isPast || closed || isFull;
                    const isSelected = cell.iso === date;
                    const isToday = cell.iso === todayStr;
                    const mostlyBusy = left !== null && left > 0 && left <= 2;
                    const title = closed
                      ? "Domingo: sin atención"
                      : isPast
                        ? "Fecha pasada"
                        : isFull
                          ? "Sin cupos disponibles"
                          : left !== null
                            ? `${left} ${left === 1 ? "cupo disponible" : "cupos disponibles"}`
                            : undefined;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        className={`bk-day${isSelected ? " is-selected" : ""}${isToday ? " is-today" : ""}`}
                        disabled={blocked}
                        aria-pressed={isSelected}
                        aria-label={`${cell.day} de ${MONTHS_ES[month].toLowerCase()}${isFull ? ", sin cupos" : closed ? ", cerrado" : ""}`}
                        title={title}
                        onClick={() => selectDate(cell.iso)}
                      >
                        <span>{cell.day}</span>
                        {left !== null && left > 0 && left < slotsForDate(cell.iso).length && !isSelected ? (
                          <span className={`bk-dot${mostlyBusy ? " is-low" : ""}`} style={mostlyBusy ? { background: "#d98a1f" } : undefined} aria-hidden="true" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <div className="bk-cal-legend">
                  <span>
                    <i style={{ background: "var(--teal)" }} /> Con cupos
                  </span>
                  <span>
                    <i style={{ background: "#d98a1f" }} /> Pocos cupos
                  </span>
                  <span>
                    <i style={{ background: "var(--violet)" }} /> Seleccionado
                  </span>
                </div>
              </div>

              <div className="bk-card">
                <p className="bk-daytitle">{summaryDate}</p>
                <p className="bk-daysub">
                  {isClosedDay ? (
                    "Domingo: no hay atención"
                  ) : isDayFull ? (
                    "Sin cupos disponibles para este día"
                  ) : (
                    <>
                      <i aria-hidden="true" /> {availableSlots.length} {availableSlots.length === 1 ? "horario disponible" : "horarios disponibles"} · 60 min
                    </>
                  )}
                </p>
                {isClosedDay ? (
                  <p className="bk-empty">Atendemos de lunes a sábado. Elige otro día en el calendario.</p>
                ) : isDayFull ? (
                  <p className="bk-empty">
                    Todos los horarios de este día están reservados{date === todayLabel ? " o ya pasaron" : ""}. Selecciona otra fecha u
                    obtén prioridad escribiéndonos por WhatsApp.
                  </p>
                ) : (
                  <div className="bk-slots" role="group" aria-label="Selecciona un horario">
                    {allHours.map((h) => {
                      const past = isSlotPast(date, h);
                      const occupied = busy.includes(h);
                      const disabled = past || occupied;
                      const selected = time === h;
                      return (
                        <button
                          key={h}
                          type="button"
                          className={`bk-slot${selected ? " is-selected" : ""}`}
                          disabled={disabled}
                          aria-pressed={selected}
                          onClick={() => {
                            setTime(h);
                            if (status === "error") {
                              setStatus("idle");
                              setMsg("");
                            }
                          }}
                        >
                          <span>{h} hrs</span>
                          <small>{past ? "Ya pasó" : occupied ? "Ocupado" : selected ? "Seleccionado" : "Disponible"}</small>
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="fine" style={{ marginTop: 14 }}>
                  Disponibilidad sincronizada con la agenda de KineFem y Google Calendar. Si un horario se ocupa mientras completas el
                  formulario, te lo avisaremos antes de enviar.
                </p>
              </div>
            </div>

            {/* Formulario / confirmación */}
            <div className="bk-card" ref={resultRef}>
              {status === "ok" && result ? (
                <div className="bk-success" role="status">
                  <span className="ref">Solicitud #{result.id.slice(-6).toUpperCase()}</span>
                  <h3>¡Gracias, {form.name.trim().split(" ")[0] || "paciente"}! Recibimos tu solicitud</h3>
                  <p>
                    <strong>{formatDateEs(result.date)}</strong> a las <strong>{result.time} hrs</strong> · {result.service} · {result.modality}
                    {result.modality === "A domicilio" && form.comuna ? ` (${form.comuna})` : ""}.
                  </p>
                  <p>
                    Enviamos el detalle a <strong>{form.email}</strong>. Nuestro equipo te contactará por WhatsApp o correo para{" "}
                    <strong>confirmar la disponibilidad</strong> de tu hora.
                  </p>
                  {result.modality === "Presencial en Providencia" ? (
                    <p>
                      Consulta: {siteConfig.address}, {siteConfig.commune} (a pasos del metro Los Leones).
                    </p>
                  ) : result.modality === "Online" ? (
                    <p>Te compartiremos el enlace de videollamada junto con la confirmación.</p>
                  ) : (
                    <p>Confirmaremos la dirección y la disponibilidad de traslado en tu comuna.</p>
                  )}
                  <div className="actions">
                    {result.eventLink ? (
                      <a className="btn" href={result.eventLink} target="_blank" rel="noopener noreferrer">
                        Ver en Google Calendar
                        <Icon name="calendar" />
                      </a>
                    ) : null}
                    <a className="btn ghost" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      ¿Dudas? Escríbenos
                      <Icon name="whatsapp" />
                    </a>
                    <button type="button" className="btn ghost" onClick={resetForAnother}>
                      Agendar otra hora
                    </button>
                  </div>
                </div>
              ) : (
                <form className="bk-form" onSubmit={submit} noValidate>
                  <div>
                    <h2 style={{ marginBottom: 6 }}>Tus datos y preferencias</h2>
                    <p className="fine" style={{ marginTop: 0 }}>
                      Los campos marcados con <span aria-hidden="true">*</span> son obligatorios. Evita incluir diagnósticos, exámenes u otros
                      antecedentes de salud sensibles: los revisaremos en la atención.
                    </p>
                  </div>

                  <div className="bk-summary" aria-live="polite">
                    <span>{summaryDate}</span>
                    <span className={time ? "" : "is-missing"}>{time ? `${time} hrs` : "Elige un horario"}</span>
                    <span>{form.service}</span>
                    <span>{form.modality}</span>
                  </div>

                  <div className="bk-row">
                    <div className="bk-field">
                      <label htmlFor="bk-service">Tratamiento *</label>
                      <select id="bk-service" value={form.service} onChange={(e) => update("service", e.target.value)} required>
                        {BOOKING_SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="bk-field">
                      <label htmlFor="bk-modality">Modalidad *</label>
                      <select id="bk-modality" value={form.modality} onChange={(e) => update("modality", e.target.value)} required>
                        {BOOKING_MODALITIES.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {form.modality === "A domicilio" ? (
                    <div className="bk-field">
                      <label htmlFor="bk-comuna">Comuna a domicilio *</label>
                      <input
                        id="bk-comuna"
                        type="text"
                        value={form.comuna}
                        onChange={(e) => update("comuna", e.target.value)}
                        placeholder="Ej.: Providencia, Ñuñoa, Las Condes…"
                        autoComplete="address-level2"
                        maxLength={80}
                        required
                      />
                      <p className="fine" style={{ marginTop: 6, marginBottom: 0 }}>
                        Atendemos a domicilio en Providencia, Ñuñoa, Las Condes, Lo Barnechea, Macul, Santiago, Peñalolén y otras comunas, además
                        de la V Región. Confirmaremos la disponibilidad para tu comuna.
                      </p>
                    </div>
                  ) : form.modality === "Online" ? (
                    <p className="fine" style={{ margin: 0 }}>
                      La rehabilitación online se realiza por videollamada. Te enviaremos el enlace al confirmar tu hora.
                    </p>
                  ) : (
                    <p className="fine" style={{ margin: 0 }}>
                      Consulta presencial en {siteConfig.address}, {siteConfig.commune} (a pasos del metro Los Leones).
                    </p>
                  )}

                  <div className="bk-row">
                    <div className="bk-field">
                      <label htmlFor="bk-name">Nombre completo *</label>
                      <input
                        id="bk-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        autoComplete="name"
                        maxLength={100}
                        placeholder="Nombre y apellido"
                        required
                      />
                    </div>
                    <div className="bk-field">
                      <label htmlFor="bk-phone">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        autoComplete="tel"
                        maxLength={30}
                        placeholder="+56 9 1234 5678"
                        required
                      />
                    </div>
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-email">Correo electrónico *</label>
                    <input
                      id="bk-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      autoComplete="email"
                      maxLength={160}
                      placeholder="tucorreo@ejemplo.cl"
                      required
                    />
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-message">
                      Mensaje <span>(opcional)</span>
                    </label>
                    <textarea
                      id="bk-message"
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      maxLength={800}
                      placeholder="Por ejemplo: si vienes por indicación médica, si prefieres horario de mañana o cualquier detalle de coordinación (sin datos clínicos sensibles)."
                    />
                  </div>

                  <label className="bk-consent" htmlFor="bk-consent">
                    <input
                      id="bk-consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      required
                    />
                    <span>
                      Autorizo a KineFem Chile a usar mis datos para coordinar esta atención y acepto la{" "}
                      <Link href="/privacidad">política de privacidad</Link>. Entiendo que esta solicitud queda sujeta a confirmación del equipo y
                      que este canal no atiende urgencias.
                    </span>
                  </label>

                  {status === "error" && msg ? (
                    <p className="bk-msg err" role="alert">
                      {msg}
                    </p>
                  ) : null}

                  <button type="submit" className="btn bk-submit" disabled={status === "loading" || !time || isClosedDay || isDayFull}>
                    {status === "loading" ? "Enviando solicitud…" : time ? `Solicitar hora · ${date.slice(8, 10)}/${date.slice(5, 7)} ${time} hrs` : "Elige un horario para continuar"}
                    <Icon name="calendar" />
                  </button>
                  <p className="fine" style={{ margin: 0, textAlign: "center" }}>
                    ¿No encuentras un horario? Escríbenos por{" "}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--violet)", textDecoration: "underline" }}>
                      WhatsApp
                    </a>{" "}
                    y buscamos una alternativa. ¿No sabes qué tratamiento elegir? Selecciona &ldquo;{EVALUATION_OPTION}&rdquo;.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

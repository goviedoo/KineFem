// Constantes y utilidades compartidas de agenda (cliente y servidor).
// Sin dependencias de Node: se puede importar desde componentes "use client".
export const TIMEZONE = "America/Santiago";
export const SESSION_MINUTES = 60;

/** Días cerrados (0 = domingo). Lunes a sábado hay atención. */
export const WEEKDAY_HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
export const SATURDAY_HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
/** Listado plano usado por el endpoint busy (unión de todos los horarios posibles). */
export const BUSINESS_HOURS = WEEKDAY_HOURS;

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** Fecha YYYY-MM-DD de hoy en hora de Chile. */
export function chileTodayStr(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function chileNowParts(now = new Date()): { hour: number; minute: number } {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, hour12: false, hour: "2-digit", minute: "2-digit" });
  const parts = fmt.formatToParts(now);
  return {
    hour: Number(parts.find((p) => p.type === "hour")!.value) % 24,
    minute: Number(parts.find((p) => p.type === "minute")!.value),
  };
}

/** Día de la semana (0 = domingo … 6 = sábado) para una fecha YYYY-MM-DD. */
export function weekdayOf(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function isValidDateStr(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [y, m, d] = date.split("-").map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Horarios disponibles según el día de la semana. Domingo: sin atención. */
export function slotsForDate(date: string): string[] {
  const dow = weekdayOf(date);
  if (dow === 0) return [];
  if (dow === 6) return SATURDAY_HOURS;
  return WEEKDAY_HOURS;
}

export function addDaysStr(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

/** Minutos de desfase de Chile respecto a UTC en un instante dado (p. ej. -180 o -240). */
function chileOffsetMinutes(at: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const localAsUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second"));
  return Math.round((localAsUtc - at.getTime()) / 60000);
}

/** Convierte una fecha + hora local de Chile (YYYY-MM-DD, HH:mm) al instante UTC real. */
export function chileLocalToUtc(date: string, time: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const wallAsUtc = Date.UTC(y, m - 1, d, hh, mm, 0);
  let guess = wallAsUtc - chileOffsetMinutes(new Date(wallAsUtc)) * 60000;
  // Segunda pasada para cruzar cambios de horario de verano/invierno.
  guess = wallAsUtc - chileOffsetMinutes(new Date(guess)) * 60000;
  return new Date(guess);
}

/** ¿El horario ya pasó (o empieza dentro de menos de `leadMinutes`) en hora de Chile? */
export function isSlotPast(date: string, time: string, now = new Date(), leadMinutes = 0): boolean {
  const slotStart = chileLocalToUtc(date, time).getTime();
  return slotStart <= now.getTime() + leadMinutes * 60000;
}

/** Formatea una fecha YYYY-MM-DD en español (p. ej. "Lunes 22 de diciembre de 2026"). */
export function formatDateEs(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const text = new Date(Date.UTC(y, m - 1, d, 12))
    .toLocaleDateString("es-CL", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
    .replace(",", "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Solo para pruebas automatizadas / desarrollo sin credenciales reales. */
export function externalServicesDisabled(): boolean {
  return process.env.EXTERNAL_SERVICES_DISABLED === "1";
}

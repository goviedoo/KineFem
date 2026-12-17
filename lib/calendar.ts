// Integración con Google Calendar (cuenta de servicio sobre el calendario compartido).
// Configura en .env: GOOGLE_CALENDAR_ID y GOOGLE_SERVICE_ACCOUNT_JSON (JSON en base64).
// Sin credenciales el sistema funciona en modo DB-only (no rompe el flujo).
// Import estático a propósito: el import() dinámico falla en el runner de Hostinger.
import { google } from "googleapis";
import {
  SESSION_MINUTES,
  addDaysStr,
  chileLocalToUtc,
  externalServicesDisabled,
  slotsForDate,
} from "./scheduling";

function getCredentials(): { calendarId: string; key: Record<string, unknown> } | null {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const creds = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!calendarId || !creds) return null;
  try {
    const key = JSON.parse(Buffer.from(creds, "base64").toString("utf8")) as Record<string, unknown>;
    return { calendarId, key };
  } catch (e) {
    console.error("GOOGLE_SERVICE_ACCOUNT_JSON inválido:", (e as Error)?.message?.slice(0, 120));
    return null;
  }
}

function getCalendar(scopes: string[]) {
  const cfg = getCredentials();
  if (!cfg) return null;
  const auth = new google.auth.GoogleAuth({ credentials: cfg.key, scopes });
  return { calendarId: cfg.calendarId, calendar: google.calendar({ version: "v3", auth }) };
}

type Interval = { start: number; end: number };

/** Consulta los intervalos ocupados del calendario entre dos instantes UTC. */
async function queryBusy(timeMin: Date, timeMax: Date): Promise<Interval[]> {
  const conn = getCalendar(["https://www.googleapis.com/auth/calendar.readonly"]);
  if (!conn) return [];
  try {
    const res = await conn.calendar.freebusy.query({
      requestBody: {
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        items: [{ id: conn.calendarId }],
      },
    });
    const busy = res.data.calendars?.[conn.calendarId]?.busy || [];
    return busy
      .filter((b) => b.start && b.end)
      .map((b) => ({ start: new Date(b.start!).getTime(), end: new Date(b.end!).getTime() }));
  } catch (e) {
    console.error("Google Calendar freebusy error:", (e as Error)?.message?.slice(0, 300));
    return [];
  }
}

/** Marca qué horarios del día se solapan con algún evento del calendario (sesiones de 60 min). */
function busySlotsFromIntervals(date: string, intervals: Interval[]): string[] {
  const out: string[] = [];
  for (const h of slotsForDate(date)) {
    const start = chileLocalToUtc(date, h).getTime();
    const end = start + SESSION_MINUTES * 60000;
    if (intervals.some((b) => b.start < end && b.end > start)) out.push(h);
  }
  return out;
}

/** Horarios ocupados en Google Calendar para un día (hora local de Chile). */
export async function getGoogleBusyTimes(date: string): Promise<string[]> {
  if (externalServicesDisabled()) return [];
  if (!getCredentials() || slotsForDate(date).length === 0) return [];
  const timeMin = chileLocalToUtc(date, "00:00");
  const timeMax = chileLocalToUtc(addDaysStr(date, 1), "00:00");
  const intervals = await queryBusy(timeMin, timeMax);
  return busySlotsFromIntervals(date, intervals);
}

/** Horarios ocupados para varios días consecutivos con una sola consulta freebusy. */
export async function getGoogleBusyRange(fromDate: string, days: number): Promise<Record<string, string[]>> {
  const result: Record<string, string[]> = {};
  const dates: string[] = [];
  for (let i = 0; i < days; i += 1) dates.push(addDaysStr(fromDate, i));
  for (const d of dates) result[d] = [];
  if (externalServicesDisabled() || !getCredentials()) return result;
  const timeMin = chileLocalToUtc(dates[0], "00:00");
  const timeMax = chileLocalToUtc(addDaysStr(dates[dates.length - 1], 1), "00:00");
  const intervals = await queryBusy(timeMin, timeMax);
  for (const d of dates) result[d] = busySlotsFromIntervals(d, intervals);
  return result;
}

/** ¿El horario solicitado se solapa con algún evento del calendario? */
export async function isGoogleSlotBusy(date: string, time: string): Promise<boolean> {
  const busy = await getGoogleBusyTimes(date);
  return busy.includes(time);
}

export type GoogleEventInput = {
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  modality: string;
  comuna?: string | null;
  message?: string | null;
};

export async function createGoogleEvent(appt: GoogleEventInput): Promise<{ id: string | null; link: string | null }> {
  if (externalServicesDisabled()) return { id: null, link: null };
  const conn = getCalendar(["https://www.googleapis.com/auth/calendar"]);
  if (!conn) return { id: null, link: null };
  try {
    const start = chileLocalToUtc(appt.date, appt.time);
    const end = new Date(start.getTime() + SESSION_MINUTES * 60000);
    // Sin conferenceData ni attendees: las cuentas de servicio en Gmail personal
    // (sin Domain-Wide Delegation) reciben 403/400 al invitar asistentes o crear Meet.
    // El evento sí queda en la agenda; el enlace de videollamada se comparte por correo/WhatsApp.
    const description = [
      "Reserva web KineFem Chile",
      `Paciente: ${appt.name}`,
      `Email: ${appt.email}`,
      `Teléfono: ${appt.phone}`,
      `Tratamiento: ${appt.service}`,
      `Modalidad: ${appt.modality}${appt.comuna ? ` (${appt.comuna})` : ""}`,
      appt.message ? `Mensaje: ${appt.message}` : "",
      "",
      `Contacto KineFem: giannioviedoo@gmail.com · WhatsApp +56 9 3370 9683`,
    ]
      .filter(Boolean)
      .join("\n");
    const event = await conn.calendar.events.insert({
      calendarId: conn.calendarId,
      requestBody: {
        summary: `KineFem · ${appt.service} — ${appt.name}`,
        description,
        location:
          appt.modality === "Presencial en Providencia"
            ? "Av. Nueva Providencia 2250, Providencia, Santiago"
            : appt.modality === "Online"
              ? "Videollamada (enlace por confirmar)"
              : `Domicilio${appt.comuna ? ` · ${appt.comuna}` : ""}`,
        start: { dateTime: start.toISOString(), timeZone: "America/Santiago" },
        end: { dateTime: end.toISOString(), timeZone: "America/Santiago" },
      },
    });
    return { id: event.data.id || null, link: event.data.htmlLink || null };
  } catch (e) {
    console.error("Google Calendar create error:", (e as Error)?.message?.slice(0, 300));
    return { id: null, link: null };
  }
}

export async function deleteGoogleEvent(eventId: string): Promise<boolean> {
  if (externalServicesDisabled() || !eventId) return false;
  const conn = getCalendar(["https://www.googleapis.com/auth/calendar"]);
  if (!conn) return false;
  try {
    await conn.calendar.events.delete({ calendarId: conn.calendarId, eventId });
    return true;
  } catch (e) {
    console.error("Google Calendar delete error:", (e as Error)?.message?.slice(0, 300));
    return false;
  }
}

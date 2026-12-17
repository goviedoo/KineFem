import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createGoogleEvent, isGoogleSlotBusy } from "@/lib/calendar";
import { sendAppointmentEmail } from "@/lib/email";
import {
  TIMEZONE,
  chileTodayStr,
  isSlotPast,
  isValidDateStr,
  slotsForDate,
} from "@/lib/scheduling";
import { BOOKING_MODALITIES, BOOKING_SERVICES } from "@/lib/services";
import { rateLimit, clientIp, pruneRateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  try {
    pruneRateLimit();
    const rl = rateLimit(`agendamiento:${clientIp(req)}`, 20, 60 * 1000);
    if (!rl.ok) {
      return NextResponse.json(
        { error: "Demasiadas solicitudes. Intenta nuevamente en unos minutos." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 30);
    const date = clean(body.date, 10);
    const time = clean(body.time, 5);
    const service = clean(body.service, 120);
    const modality = clean(body.modality, 60) || BOOKING_MODALITIES[0];
    const comuna = clean(body.comuna, 80);
    const message = clean(body.message, 800);
    const consent = body.consent === true;

    if (!name || !email || !phone || !date || !time || !service || !consent) {
      return NextResponse.json({ error: "Faltan campos obligatorios o el consentimiento." }, { status: 400 });
    }
    if (name.length < 2) return NextResponse.json({ error: "Ingresa tu nombre completo." }, { status: 400 });
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Ingresa un correo electrónico válido." }, { status: 400 });
    if (phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json({ error: "Ingresa un teléfono de contacto válido (ej.: +56 9 1234 5678)." }, { status: 400 });
    }
    if (!(BOOKING_SERVICES as readonly string[]).includes(service)) {
      return NextResponse.json({ error: "Selecciona un tratamiento válido." }, { status: 400 });
    }
    if (!(BOOKING_MODALITIES as readonly string[]).includes(modality)) {
      return NextResponse.json({ error: "Selecciona una modalidad válida." }, { status: 400 });
    }
    if (modality === "A domicilio" && comuna.length < 2) {
      return NextResponse.json({ error: "Indica tu comuna para coordinar la atención a domicilio." }, { status: 400 });
    }
    if (!isValidDateStr(date)) {
      return NextResponse.json({ error: "Fecha inválida." }, { status: 400 });
    }

    const today = chileTodayStr();
    if (date < today) {
      return NextResponse.json({ error: "No se puede agendar en una fecha pasada." }, { status: 400 });
    }
    const allowedSlots = slotsForDate(date);
    if (allowedSlots.length === 0) {
      return NextResponse.json({ error: "No atendemos los domingos. Elige otro día." }, { status: 400 });
    }
    if (!allowedSlots.includes(time)) {
      return NextResponse.json(
        { error: `Horario fuera de atención. Elige uno entre ${allowedSlots[0]} y ${allowedSlots[allowedSlots.length - 1]} hrs.` },
        { status: 400 }
      );
    }
    if (isSlotPast(date, time)) {
      return NextResponse.json({ error: "Ese horario ya pasó. Elige otro horario disponible." }, { status: 400 });
    }

    // 1) Conflicto en base de datos
    const exists = await prisma.appointment.findFirst({
      where: { date, time, status: { not: "cancelled" } },
      select: { id: true },
    });
    if (exists) {
      return NextResponse.json({ error: "Ese horario ya no está disponible. Elige otro." }, { status: 409 });
    }

    // 2) Conflicto en Google Calendar (en tiempo real)
    try {
      if (await isGoogleSlotBusy(date, time)) {
        return NextResponse.json({ error: "Ese horario ya no está disponible. Elige otro." }, { status: 409 });
      }
    } catch (e) {
      console.error("isGoogleSlotBusy failed:", (e as Error)?.message?.slice(0, 200));
    }

    const created = await prisma.appointment.create({
      data: {
        name,
        email,
        phone,
        date,
        time,
        service,
        modality,
        comuna: modality === "A domicilio" ? comuna : null,
        message: message || null,
        consent: true,
      },
    });
    await prisma.consent.create({
      data: { email, type: "privacy", granted: true, userAgent: req.headers.get("user-agent") ?? undefined },
    });

    // 3) Google Calendar + correos (no bloquean la respuesta si fallan)
    let eventLink: string | null = null;
    try {
      const ev = await createGoogleEvent({ date, time, name, email, phone, service, modality, comuna, message });
      eventLink = ev.link;
      if (ev.id) {
        await prisma.appointment.update({ where: { id: created.id }, data: { googleEventId: ev.id } });
      }
    } catch (e) {
      console.error("createGoogleEvent failed:", (e as Error)?.message?.slice(0, 200));
    }
    try {
      await sendAppointmentEmail({
        date,
        time,
        name,
        email,
        phone,
        service,
        modality,
        comuna: modality === "A domicilio" ? comuna : null,
        message: message || null,
        eventLink,
        confirmed: false,
      });
    } catch (e) {
      // Solo mensaje: el objeto error podría contener datos personales.
      console.error("sendAppointmentEmail failed:", (e as Error)?.message?.slice(0, 200));
    }

    return NextResponse.json({
      ok: true,
      id: created.id,
      date,
      time,
      service,
      modality,
      timezone: TIMEZONE,
      eventLink,
    });
  } catch (e) {
    console.error("POST /api/agendamiento error:", (e as Error)?.message?.slice(0, 300));
    return NextResponse.json({ error: "No pudimos registrar tu reserva. Intenta nuevamente o escríbenos por WhatsApp." }, { status: 500 });
  }
}

/** Listado interno (solo panel admin autenticado). */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const status = searchParams.get("status");
  const where: Record<string, unknown> = {};
  if (date) where.date = date;
  if (status && ["pending", "confirmed", "cancelled"].includes(status)) where.status = status;
  const appts = await prisma.appointment.findMany({ where, orderBy: [{ date: "asc" }, { time: "asc" }], take: 300 });
  return NextResponse.json(appts);
}

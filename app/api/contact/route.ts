import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit, clientIp, pruneRateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";
import { getSession } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  try {
    pruneRateLimit();
    const rl = rateLimit(`contact:${clientIp(req)}`, 20, 60 * 1000);
    if (!rl.ok) {
      return NextResponse.json(
        { error: "Demasiadas solicitudes. Intenta más tarde." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
    }
    // Honeypot antispam: si viene completado, respondemos OK sin guardar nada.
    if (clean(body.website, 100)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 100);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 30);
    const message = clean(body.message, 2000);
    const consent = body.consent === true;

    if (!name || !email || !message || !consent) {
      return NextResponse.json({ error: "Completa nombre, correo, mensaje y acepta el uso de tus datos." }, { status: 400 });
    }
    if (name.length < 2) return NextResponse.json({ error: "Ingresa tu nombre." }, { status: 400 });
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Ingresa un correo electrónico válido." }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Cuéntanos un poco más en tu mensaje (mínimo 10 caracteres)." }, { status: 400 });

    const contact = await prisma.contact.create({
      data: { name, email, phone: phone || null, message, consent: true, source: "contacto" },
    });
    await prisma.consent.create({
      data: {
        email,
        type: "privacy",
        granted: true,
        ip: clientIp(req),
        userAgent: req.headers.get("user-agent") ?? undefined,
      },
    });
    try {
      await sendContactEmail({ name, email, phone: phone || null, message });
    } catch (e) {
      console.error("sendContactEmail failed:", (e as Error)?.message?.slice(0, 200));
    }
    return NextResponse.json({ ok: true, id: contact.id });
  } catch (e) {
    console.error("POST /api/contact error:", (e as Error)?.message?.slice(0, 300));
    return NextResponse.json({ error: "No pudimos enviar tu consulta. Intenta por WhatsApp." }, { status: 500 });
  }
}

/** Listado interno (solo panel admin autenticado). */
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const contacts = await prisma.contact.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
  return NextResponse.json(contacts);
}

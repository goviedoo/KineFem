import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit, clientIp, pruneRateLimit } from "@/lib/rate-limit";
import { sendNewsletterWelcome } from "@/lib/email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    pruneRateLimit();
    const rl = rateLimit(`newsletter:${clientIp(req)}`, 10, 60 * 1000);
    if (!rl.ok) {
      return NextResponse.json(
        { error: "Demasiados intentos. Intenta más tarde." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
    }
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 160) : "";
    const consent = body.consent === true;
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Ingresa un correo electrónico válido." }, { status: 400 });
    if (!consent) return NextResponse.json({ error: "Debes aceptar recibir novedades por correo." }, { status: 400 });

    const existing = await prisma.subscriber.findUnique({ where: { email } });
    if (!existing) {
      await prisma.subscriber.create({ data: { email, consent: true } });
      await prisma.consent.create({
        data: {
          email,
          type: "marketing",
          granted: true,
          ip: clientIp(req),
          userAgent: req.headers.get("user-agent") ?? undefined,
        },
      });
      try {
        await sendNewsletterWelcome(email);
      } catch (e) {
        console.error("sendNewsletterWelcome failed:", (e as Error)?.message?.slice(0, 200));
      }
    }
    return NextResponse.json({ ok: true, already: !!existing });
  } catch (e) {
    console.error("POST /api/newsletter error:", (e as Error)?.message?.slice(0, 300));
    return NextResponse.json({ error: "No pudimos completar la suscripción." }, { status: 500 });
  }
}

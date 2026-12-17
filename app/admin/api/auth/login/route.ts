import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, verifyPassword } from "@/lib/auth";
import { rateLimit, clientIp, pruneRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  pruneRateLimit();
  let username = "";
  let password = "";
  try {
    const body = (await req.json()) as { username?: unknown; password?: unknown };
    username = typeof body.username === "string" ? body.username.trim() : "";
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }
  // Anti fuerza bruta: 10 intentos / 10 min por IP+usuario (respuesta genérica).
  const rl = rateLimit(`login:${clientIp(req)}:${username.slice(0, 64)}`, 10, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Demasiados intentos. Intenta más tarde." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  if (!username || !password) return NextResponse.json({ error: "Faltan credenciales" }, { status: 400 });
  const user = await prisma.adminUser.findUnique({ where: { username } });
  if (!user) return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
  const ok = await verifyPassword(password, user.password);
  if (!ok) return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
  await createSession({ sub: user.id, username: user.username, role: user.role, mustChangePassword: user.mustChangePassword });
  await prisma.auditLog.create({ data: { userId: user.id, action: "auth.login", targetId: user.id } });
  return NextResponse.json({ ok: true, mustChangePassword: user.mustChangePassword, name: user.name || user.username });
}

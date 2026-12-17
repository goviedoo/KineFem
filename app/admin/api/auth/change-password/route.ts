import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword, verifyPassword, validatePasswordPolicy, createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  let currentPassword = "";
  let newPassword = "";
  try {
    const body = (await req.json()) as { currentPassword?: unknown; newPassword?: unknown };
    currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
    newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }
  if (!currentPassword || !newPassword) return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
  const policy = validatePasswordPolicy(newPassword);
  if (policy) return NextResponse.json({ error: policy }, { status: 400 });
  const user = await prisma.adminUser.findUnique({ where: { id: session.sub } });
  if (!user) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
  const ok = await verifyPassword(currentPassword, user.password);
  if (!ok) return NextResponse.json({ error: "Contraseña actual incorrecta" }, { status: 401 });
  const hash = await hashPassword(newPassword);
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { password: hash, mustChangePassword: false },
  });
  await prisma.auditLog.create({ data: { userId: user.id, action: "auth.change_password", targetId: user.id } });
  await createSession({ sub: user.id, username: user.username, role: user.role, mustChangePassword: false });
  return NextResponse.json({ ok: true });
}

import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import bcrypt from "bcryptjs";

const COOKIE_NAME = "kf_admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 horas

async function isHttps() {
  try {
    const h = await headers();
    const proto = (h.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
    if (proto) return proto === "https";
  } catch {
    /* fuera de request */
  }
  return process.env.NODE_ENV === "production";
}

function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET debe tener al menos 32 caracteres");
  return new TextEncoder().encode(s);
}

export type SessionPayload = { sub: string; username: string; role: string; mustChangePassword: boolean };

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(getSecret());
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: await isHttps(),
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 10);
}

export function validatePasswordPolicy(pwd: string): string | null {
  if (pwd.length < 10) return "Mínimo 10 caracteres";
  if (!/[A-Z]/.test(pwd)) return "Debe incluir al menos una mayúscula";
  if (!/[a-z]/.test(pwd)) return "Debe incluir al menos una minúscula";
  if (!/[0-9]/.test(pwd)) return "Debe incluir al menos un número";
  return null;
}

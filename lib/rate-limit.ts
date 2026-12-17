// Rate-limit en memoria (por instancia). Suficiente para deploy single-instance
// en Hostinger; para múltiples instancias conviene Redis/Upstash.
type Entry = { count: number; reset: number };
const store = new Map<string, Entry>();

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now >= entry.reset) {
    store.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfterSec: 0 };
  }
  entry.count += 1;
  if (entry.count > limit) {
    return { ok: false, retryAfterSec: Math.ceil((entry.reset - now) / 1000) };
  }
  return { ok: true, retryAfterSec: 0 };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

// Limpieza periódica para que el mapa no crezca sin cota.
let checks = 0;
export function pruneRateLimit() {
  checks += 1;
  if (checks % 1000 !== 0) return;
  const now = Date.now();
  for (const [k, v] of store) if (now >= v.reset) store.delete(k);
}

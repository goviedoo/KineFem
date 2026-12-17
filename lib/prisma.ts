import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "./generated/prisma/client";

// El engine nativo (.node) lo descarga `prisma generate` en lib/generated/prisma.
// Empaquetarlo con webpack puede romper su resolución ("could not locate the Query
// Engine"), por eso apuntamos explícitamente con la variable que el runtime honra.
function pointToQueryEngine() {
  try {
    if (process.env.PRISMA_QUERY_ENGINE_LIBRARY) return;
    const dir = path.join(process.cwd(), "lib", "generated", "prisma");
    const files = readdirSync(dir).filter((f) => f.includes("query_engine"));
    if (!files.length) return;
    const pick =
      files.find((f) =>
        process.platform === "win32" ? f.includes("windows") : f.endsWith(".so.node") || f.endsWith(".dylib.node")
      ) ?? files[0];
    const full = path.join(dir, pick);
    if (existsSync(full)) process.env.PRISMA_QUERY_ENGINE_LIBRARY = full;
  } catch {
    // resolución estándar de Prisma
  }
}
pointToQueryEngine();

// SQLite: Prisma CLI (db push / seed) resuelve `file:./dev.db` respecto a
// prisma/schema.prisma, pero el cliente en runtime lo resuelve respecto al
// cwd. Normalizamos a ruta absoluta usando el archivo que exista.
function normalizeSqliteUrl() {
  const url = process.env.DATABASE_URL;
  if (!url || !url.startsWith("file:")) return;
  const raw = url.slice("file:".length);
  if (!raw || path.isAbsolute(raw)) return;
  const fromCwd = path.resolve(/*turbopackIgnore: true*/ process.cwd(), raw);
  const fromPrisma = path.resolve(/*turbopackIgnore: true*/ process.cwd(), "prisma", raw);
  const chosen = existsSync(fromCwd) ? fromCwd : existsSync(fromPrisma) ? fromPrisma : fromCwd;
  process.env.DATABASE_URL = `file:${chosen}`;
}
normalizeSqliteUrl();

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

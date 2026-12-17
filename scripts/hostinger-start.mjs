// Arranque unificado local + Hostinger (hPanel usa "npm start").
// - Si DATABASE_URL es mysql://... -> sincroniza schema (db push) y seed idempotente.
// - Siempre: un solo proceso next start en foreground en $PORT.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const dbUrl = process.env.DATABASE_URL || "";
const port = process.env.PORT || "3000";
// stdin ignorado: el runner de Hostinger entrega un stdin compartido que al
// tocarlo (tsx/next durante el arranque) lanzaba "open EEXIST".
const stdio = ["ignore", "inherit", "inherit"];
const SCHEMA = "prisma/schema.prisma";

function syncSchema() {
  const backup = readFileSync(SCHEMA, "utf8");
  if (!backup.includes('provider = "sqlite"')) return;
  try {
    writeFileSync(SCHEMA, backup.replace('provider = "sqlite"', 'provider = "mysql"'));
    execSync("npx prisma db push --skip-generate", { stdio });
    console.log("[start] db push OK");
  } catch (e) {
    console.log("[start] WARN: db push fallo: " + (e && e.message ? e.message : String(e)));
  } finally {
    writeFileSync(SCHEMA, backup);
  }
}

if (dbUrl.startsWith("mysql://")) {
  syncSchema();
  console.log("[start] seed admins (mysql)");
  try {
    execSync("npx tsx prisma/seed.ts", { stdio });
    console.log("[start] seed OK");
  } catch (e) {
    // El seed es idempotente y los admins ya existen: un fallo aqui nunca debe tumbar el servidor.
    console.log("[start] WARN: seed fallo, se continua igual: " + (e && e.message ? e.message : String(e)));
  }
}

execSync(`npx next start -p ${String(port)}`, { stdio });

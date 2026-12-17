// Build unificado local + Hostinger (hPanel solo ofrece "npm run build").
// - Si DATABASE_URL es mysql://... -> flujo Hostinger: conmuta provider
//   sqlite->mysql, generate + db push, next build --webpack (Turbopack rompe
//   el engine nativo de Prisma con "open EEXIST") y restaura schema a sqlite.
// - Si no -> build local normal (next build, SQLite intacto).
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const SCHEMA = "prisma/schema.prisma";
const dbUrl = process.env.DATABASE_URL || "";

if (!dbUrl.startsWith("mysql://")) {
  console.log("[build] local (sqlite) -> next build");
  execSync("npx next build", { stdio: "inherit" });
  process.exit(0);
}

const backup = readFileSync(SCHEMA, "utf8");
if (!backup.includes('provider = "sqlite"')) {
  throw new Error("build esperaba provider sqlite en schema.prisma");
}

try {
  writeFileSync(SCHEMA, backup.replace('provider = "sqlite"', 'provider = "mysql"'));
  console.log("[build] provider -> mysql");
  execSync("npx prisma generate", { stdio: "inherit" });
  try {
    execSync("npx prisma db push", { stdio: "inherit" });
  } catch {
    // El contenedor de build a veces no alcanza MySQL; el schema ya existe en prod.
    console.log("[build] WARN: db push sin conexion, se continua con el build");
  }
  // Hostinger inicia Next.js directamente y no siempre ejecuta `npm start`.
  // Sembrar aquí garantiza que el primer administrador exista en producción.
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
  execSync("npx next build --webpack", { stdio: "inherit" });
  console.log("[build] OK");
} finally {
  writeFileSync(SCHEMA, backup);
  console.log("[build] schema.prisma restaurado a sqlite");
}

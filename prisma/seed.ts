// Crea los usuarios administradores iniciales del panel.
// Cambia las contraseñas temporales al primer ingreso (mustChangePassword = true).
import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Kinefem2026!";
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const admins: Array<{ username: string; name: string }> = [{ username: "kinefem", name: "KineFem Chile" }];
  if (process.env.SEED_SECOND_ADMIN_USERNAME) {
    admins.push({ username: process.env.SEED_SECOND_ADMIN_USERNAME, name: process.env.SEED_SECOND_ADMIN_NAME || "Administrador" });
  }
  for (const a of admins) {
    await prisma.adminUser.upsert({
      where: { username: a.username },
      update: {},
      create: { username: a.username, password: adminHash, name: a.name, role: "superadmin", mustChangePassword: true },
    });
    console.log(`seeded ${a.username}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

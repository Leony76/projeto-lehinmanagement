
import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

const seed = async () => {
  const email = "admin@gmail.com";
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_PASSWORD não configurada.");
  }

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: "Admin",
      email,
      emailVerified: true,
      role: "ADMIN",
      isActive: true,
    },
  });

  const credentialAccount = await prisma.account.findFirst({
    where: {
      userId: admin.id,
      providerId: "credential",
    },
  });

  if (!credentialAccount) {
    const hashedPassword = await hashPassword(password);

    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: admin.id,
        providerId: "credential",
        userId: admin.id,
        password: hashedPassword,
      },
    });
  }

  console.log("Seed concluída: administrador configurado.");
};

seed().catch((error) => {
  console.error("Erro ao executar seed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
  await pool.end();
});

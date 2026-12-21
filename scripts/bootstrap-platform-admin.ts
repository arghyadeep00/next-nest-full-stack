import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { isEmail } from "class-validator";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../prisma/generated/prisma/client";
import { createUid, withUidRetry } from "../server/common/uid";

dotenv.config({ path: ".env.server", quiet: true });

async function main() {
  const name = process.env.BOOTSTRAP_ADMIN_NAME?.trim();
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  const databaseUrl = process.env.DATABASE_URL;
  if (
    !name ||
    name.length > 100 ||
    !email ||
    !isEmail(email) ||
    email.length > 254 ||
    !password ||
    !databaseUrl ||
    password.length < 12 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    throw new Error(
      "Set DATABASE_URL and BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_EMAIL, and BOOTSTRAP_ADMIN_PASSWORD (12-72 UTF-8 bytes).",
    );
  }
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl }),
  });
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    await withUidRetry(() =>
      prisma.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(549815034617)`;
        if (await tx.admin.count())
          throw new Error("An admin already exists; bootstrap is disabled.");
        await tx.admin.create({
          data: {
            uid: createUid(),
            name,
            email,
            password_hash: passwordHash,
            type: "SUPER_ADMIN",
          },
        });
      }),
    );
    console.log("Initial super admin created.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Bootstrap failed.");
  process.exitCode = 1;
});

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@eicc.sa").toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.log("NO_USER", email);
    return;
  }
  const ok = await bcrypt.compare(process.env.ADMIN_PASSWORD || "admin123456", user.password);
  console.log({
    id: user.id,
    email: user.email,
    isAdmin: user.isAdmin,
    status: user.status,
    passwordMatches: ok,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

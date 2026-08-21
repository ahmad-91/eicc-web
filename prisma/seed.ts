import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@eicc.sa").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 10) {
    throw new Error(
      "Set ADMIN_PASSWORD in .env (at least 10 characters) before seeding"
    );
  }
  const password = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password,
      isAdmin: true,
      status: "active",
    },
    create: {
      name: "Admin",
      email: adminEmail,
      password,
      isAdmin: true,
      status: "active",
    },
  });

  if (!(await prisma.hero.findFirst())) {
    await prisma.hero.create({
      data: {
        translations: {
          ar: { title: "شركة العماد المتكاملة للمقاولات", description: null },
          en: { title: "EICC Contracting", description: null },
        },
      },
    });
  }

  if (!(await prisma.about.findFirst())) {
    await prisma.about.create({
      data: {
        translations: {
          ar: {
            title: null,
            description: null,
            vision: { title: null, description: null },
            mission: { title: null, description: null },
            values: { title: null, description: null, items: [] },
          },
          en: {
            title: null,
            description: null,
            vision: { title: null, description: null },
            mission: { title: null, description: null },
            values: { title: null, description: null, items: [] },
          },
        },
        valueIcons: [],
      },
    });
  }

  if (!(await prisma.contact.findFirst())) {
    await prisma.contact.create({
      data: {
        translations: {
          ar: { address1: null, address2: null, working_hours1: null, working_hours2: null },
          en: { address1: null, address2: null, working_hours1: null, working_hours2: null },
        },
      },
    });
  }

  console.log("Seed complete. Admin:", adminEmail);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

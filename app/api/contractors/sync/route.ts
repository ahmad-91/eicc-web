import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatNamedItem } from "lib/serializers";
import { asArray } from "lib/formatters";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const items = asArray(body.items);

  await prisma.$transaction(async (tx) => {
    await tx.contractor.deleteMany();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      await tx.contractor.create({
        data: {
          image: item.image || null,
          translations: item.translations || {},
          sortOrder: item.sort_order ?? i,
        },
      });
    }
  });

  const rows = await prisma.contractor.findMany({ orderBy: { sortOrder: "asc" } });
  return Response.json(rows.map(formatNamedItem));
}

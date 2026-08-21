import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatNamedItem } from "lib/serializers";

export async function GET() {
  const rows = await prisma.contractor.findMany({ orderBy: { sortOrder: "asc" } });
  return Response.json(rows.map(formatNamedItem));
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const row = await prisma.contractor.create({
    data: {
      image: body.image || null,
      translations: body.translations || {},
      sortOrder: Number(body.sort_order) || 0,
    },
  });
  return Response.json(formatNamedItem(row), { status: 201 });
}

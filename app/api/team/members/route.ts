import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const member = await prisma.teamMember.create({
    data: {
      photo: body.photo || null,
      type: body.type === "partner" ? "partner" : "staff",
      translations: body.translations || {},
      sortOrder: Number(body.sort_order) || 0,
    },
  });

  return Response.json({ success: true, id: member.id });
}

import { NextRequest } from "next/server";
import { prisma, isPrismaNotFound } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatNamedItem } from "lib/serializers";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const data: any = {};
  if ("image" in body) data.image = body.image || null;
  if ("translations" in body) data.translations = body.translations || {};
  if ("sort_order" in body) data.sortOrder = Number(body.sort_order) || 0;

  try {
    const row = await prisma.contractor.update({ where: { id: Number(id) }, data });
    return Response.json(formatNamedItem(row));
  } catch (err) {
    if (isPrismaNotFound(err)) return Response.json({ message: "Not found" }, { status: 404 });
    throw err;
  }
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { id } = await ctx.params;
  try {
    await prisma.contractor.delete({ where: { id: Number(id) } });
    return Response.json({ success: true });
  } catch (err) {
    if (isPrismaNotFound(err)) return Response.json({ message: "Not found" }, { status: 404 });
    throw err;
  }
}

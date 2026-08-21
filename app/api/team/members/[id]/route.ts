import { NextRequest } from "next/server";
import { prisma, isPrismaNotFound } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { id } = await ctx.params;
  const memberId = Number(id);
  if (!Number.isInteger(memberId)) {
    return Response.json({ message: "Not found" }, { status: 404 });
  }
  const body = await req.json().catch(() => ({}));

  const data: any = {};
  if ("photo" in body) data.photo = body.photo || null;
  if ("type" in body) data.type = body.type === "partner" ? "partner" : "staff";
  if ("translations" in body) data.translations = body.translations || {};
  if ("sort_order" in body) data.sortOrder = Number(body.sort_order) || 0;

  try {
    const member = await prisma.teamMember.update({ where: { id: memberId }, data });
    return Response.json({ success: true, id: member.id });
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
    await prisma.teamMember.delete({ where: { id: Number(id) } });
    return Response.json({ success: true });
  } catch (err) {
    if (isPrismaNotFound(err)) return Response.json({ message: "Not found" }, { status: 404 });
    throw err;
  }
}

import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatProject } from "lib/serializers";
import { asArray, asObject, slugify } from "lib/formatters";

type Ctx = { params: Promise<{ slug: string }> };

async function findProject(slugOrId: string) {
  const bySlug = await prisma.project.findUnique({ where: { slug: slugOrId } });
  if (bySlug) return bySlug;
  const asId = Number(slugOrId);
  if (Number.isInteger(asId) && String(asId) === slugOrId) {
    return prisma.project.findUnique({ where: { id: asId } });
  }
  return null;
}

export async function GET(_req: NextRequest, ctx: Ctx) {
  const { slug } = await ctx.params;
  const row = await findProject(slug);
  if (!row) return Response.json({ message: "Not found" }, { status: 404 });
  return Response.json(formatProject(row));
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { slug } = await ctx.params;
  const existing = await findProject(slug);
  if (!existing) return Response.json({ message: "Not found" }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const data: any = {};
  if ("image" in body) data.image = body.image || null;
  if ("gallery" in body) data.gallery = asArray(body.gallery);
  if ("value" in body) data.value = body.value || null;
  if ("translations" in body) {
    data.translations = body.translations || {};
    const t = asObject(data.translations);
    const ar = asObject(t.ar);
    const en = asObject(t.en);
    data.slug = body.slug || slugify(ar.title || en.title) || existing.slug;
  }
  if ("sort_order" in body) data.sortOrder = Number(body.sort_order) || 0;
  if ("slug" in body && body.slug) data.slug = body.slug;

  if (data.slug && data.slug !== existing.slug) {
    const clash = await prisma.project.findUnique({ where: { slug: data.slug } });
    if (clash && clash.id !== existing.id) {
      data.slug = `${data.slug}-${Date.now()}`;
    }
  }

  const row = await prisma.project.update({ where: { id: existing.id }, data });
  return Response.json(formatProject(row));
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { slug } = await ctx.params;
  const existing = await findProject(slug);
  if (!existing) return Response.json({ message: "Not found" }, { status: 404 });
  await prisma.project.delete({ where: { id: existing.id } });
  return Response.json({ success: true });
}

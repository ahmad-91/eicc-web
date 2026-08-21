import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatCertificate } from "lib/serializers";
import { asObject, slugify } from "lib/formatters";

type Ctx = { params: Promise<{ slug: string }> };

async function findCert(slugOrId: string) {
  const bySlug = await prisma.certificate.findUnique({ where: { slug: slugOrId } });
  if (bySlug) return bySlug;
  const asId = Number(slugOrId);
  if (Number.isInteger(asId) && String(asId) === slugOrId) {
    return prisma.certificate.findUnique({ where: { id: asId } });
  }
  return null;
}

function parseDate(value: any) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET(_req: NextRequest, ctx: Ctx) {
  const { slug } = await ctx.params;
  const row = await findCert(slug);
  if (!row) return Response.json({ message: "Not found" }, { status: 404 });
  return Response.json(formatCertificate(row));
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { slug } = await ctx.params;
  const existing = await findCert(slug);
  if (!existing) return Response.json({ message: "Not found" }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const data: any = {};
  if ("image_ar" in body) data.imageAr = body.image_ar || null;
  if ("image_en" in body) data.imageEn = body.image_en || null;
  if ("badge" in body) data.badge = body.badge || null;
  if ("number" in body) data.number = body.number || null;
  if ("issue" in body) data.issue = parseDate(body.issue);
  if ("expiry" in body) data.expiry = parseDate(body.expiry);
  if ("translations" in body) {
    data.translations = body.translations || {};
    const t = asObject(data.translations);
    data.slug = body.slug || slugify(asObject(t.ar).name || asObject(t.en).name) || existing.slug;
  }
  if ("sort_order" in body) data.sortOrder = Number(body.sort_order) || 0;
  if ("slug" in body && body.slug) data.slug = body.slug;

  if (data.slug && data.slug !== existing.slug) {
    const clash = await prisma.certificate.findUnique({ where: { slug: data.slug } });
    if (clash && clash.id !== existing.id) {
      data.slug = `${data.slug}-${Date.now()}`;
    }
  }

  const row = await prisma.certificate.update({ where: { id: existing.id }, data });
  return Response.json(formatCertificate(row));
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const { slug } = await ctx.params;
  const existing = await findCert(slug);
  if (!existing) return Response.json({ message: "Not found" }, { status: 404 });
  await prisma.certificate.delete({ where: { id: existing.id } });
  return Response.json({ success: true });
}

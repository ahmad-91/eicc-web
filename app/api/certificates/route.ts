import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatCertificate } from "lib/serializers";
import { asObject, slugify } from "lib/formatters";

function certSlug(translations: any) {
  const t = asObject(translations);
  const ar = asObject(t.ar);
  const en = asObject(t.en);
  return slugify(ar.name || en.name);
}

function parseDate(value: any) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET() {
  const rows = await prisma.certificate.findMany({ orderBy: { sortOrder: "asc" } });
  return Response.json(rows.map(formatCertificate));
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const translations = body.translations || {};
  let slug = body.slug || certSlug(translations);
  const exists = await prisma.certificate.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now()}`;

  const row = await prisma.certificate.create({
    data: {
      slug,
      imageAr: body.image_ar || null,
      imageEn: body.image_en || null,
      badge: body.badge || null,
      number: body.number || null,
      issue: parseDate(body.issue),
      expiry: parseDate(body.expiry),
      translations,
      sortOrder: Number(body.sort_order) || 0,
    },
  });
  return Response.json(formatCertificate(row), { status: 201 });
}

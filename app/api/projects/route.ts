import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatProject } from "lib/serializers";
import { asArray, asObject, slugify } from "lib/formatters";

function projectSlug(translations: any) {
  const t = asObject(translations);
  const ar = asObject(t.ar);
  const en = asObject(t.en);
  return slugify(ar.title || en.title || ar.name || en.name);
}

export async function GET() {
  const rows = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
  return Response.json(rows.map(formatProject));
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const translations = body.translations || {};
  let slug = body.slug || projectSlug(translations);
  const exists = await prisma.project.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now()}`;

  const row = await prisma.project.create({
    data: {
      slug,
      image: body.image || null,
      gallery: asArray(body.gallery),
      value: body.value || null,
      translations,
      sortOrder: Number(body.sort_order) || 0,
    },
  });
  return Response.json(formatProject(row), { status: 201 });
}

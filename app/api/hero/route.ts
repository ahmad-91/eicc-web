import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { emptyHero, formatHero } from "lib/serializers";

export async function GET() {
  const hero = await prisma.hero.findFirst();
  return Response.json(hero ? formatHero(hero) : emptyHero());
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const existing = await prisma.hero.findFirst();
  const data: any = {};
  if ("image" in body) data.image = body.image || null;
  if ("translations" in body) data.translations = body.translations || {};

  const hero = existing
    ? await prisma.hero.update({ where: { id: existing.id }, data })
    : await prisma.hero.create({
        data: {
          image: data.image ?? null,
          translations: data.translations ?? emptyHero().translations,
        },
      });

  return Response.json(formatHero(hero));
}

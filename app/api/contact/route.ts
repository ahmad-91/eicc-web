import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { emptyContact, formatContact } from "lib/serializers";

export async function GET() {
  const contact = await prisma.contact.findFirst();
  return Response.json(contact ? formatContact(contact) : emptyContact());
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const existing = await prisma.contact.findFirst();
  const social = body.social || {};

  const data: any = {};
  if ("email1" in body) data.email1 = body.email1 || null;
  if ("email2" in body) data.email2 = body.email2 || null;
  if ("phone1" in body) data.phone1 = body.phone1 || null;
  if ("phone2" in body) data.phone2 = body.phone2 || null;
  if ("map_embed" in body) data.mapEmbed = body.map_embed || null;
  if ("translations" in body) data.translations = body.translations;

  for (const key of [
    "whatsapp",
    "facebook",
    "instagram",
    "linkedin",
    "twitter",
    "tiktok",
    "snapchat",
    "telegram",
    "youtube",
  ]) {
    if (key in social) data[key] = social[key] || null;
  }

  const contact = existing
    ? await prisma.contact.update({ where: { id: existing.id }, data })
    : await prisma.contact.create({
        data: {
          translations: data.translations ?? emptyContact().translations,
          ...data,
        },
      });

  return Response.json(formatContact(contact));
}

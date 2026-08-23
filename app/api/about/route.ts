import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { emptyAbout, formatAbout } from "lib/serializers";
import { asArray } from "lib/formatters";

export async function GET() {
  const about = await prisma.about.findFirst();
  return Response.json(about ? formatAbout(about) : emptyAbout());
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const existing = await prisma.about.findFirst();

  const data: any = {};
  if ("translations" in body) data.translations = body.translations;
  if ("value_icons" in body) data.valueIcons = asArray(body.value_icons);
  if ("vision_image" in body) data.visionImage = body.vision_image || null;
  if ("mission_image" in body) data.missionImage = body.mission_image || null;
  if ("values_image" in body) data.valuesImage = body.values_image || null;
  if ("iso_certificate" in body) data.isoCertificate = body.iso_certificate || null;
  if ("commercial_register" in body) data.commercialRegister = body.commercial_register || null;
  if ("tax_number" in body) data.taxNumber = body.tax_number || null;
  if ("riyadh_membership" in body) data.riyadhMembership = body.riyadh_membership || null;
  if ("show_sectors" in body) data.showSectors = Boolean(body.show_sectors);

  if (body.stats) {
    if ("years" in body.stats) data.statYears = Number(body.stats.years) || 0;
    if ("services" in body.stats) data.statServices = Number(body.stats.services) || 0;
    if ("projects" in body.stats) data.statProjects = Number(body.stats.projects) || 0;
    if ("iso" in body.stats) data.statIso = Number(body.stats.iso) || 0;
  }

  if (Array.isArray(body.images)) {
    data.image1 = body.images[0] || null;
    data.image2 = body.images[1] || null;
    data.image3 = body.images[2] || null;
    data.image4 = body.images[3] || null;
  }

  const about = existing
    ? await prisma.about.update({ where: { id: existing.id }, data })
    : await prisma.about.create({
        data: {
          translations: data.translations ?? emptyAbout().translations,
          valueIcons: data.valueIcons ?? [],
          ...data,
        },
      });

  return Response.json(formatAbout(about));
}

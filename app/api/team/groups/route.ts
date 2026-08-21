import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { isAuthUser, requireAdmin } from "lib/auth";
import { formatTeam } from "lib/serializers";
import { asArray, asObject } from "lib/formatters";

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const groups = asArray(body.groups);

  await prisma.$transaction(async (tx) => {
    await tx.teamGroupItem.deleteMany();
    await tx.teamGroup.deleteMany();

    for (let gi = 0; gi < groups.length; gi++) {
      const g = groups[gi];
      const created = await tx.teamGroup.create({
        data: {
          key: g.key || `group-${gi + 1}`,
          translations: g.translations || {},
          sortOrder: g.sort_order ?? gi,
        },
      });
      const items = asArray(g.items);
      for (let ii = 0; ii < items.length; ii++) {
        const item = items[ii];
        await tx.teamGroupItem.create({
          data: {
            teamGroupId: created.id,
            translations: item.translations || {},
            icon: item.icon || null,
            color: item.color || null,
            count: Number(item.count) || 0,
            sortOrder: item.sort_order ?? ii,
          },
        });
      }
    }
  });

  const [freshGroups, members] = await Promise.all([
    prisma.teamGroup.findMany({
      include: { items: { orderBy: { sortOrder: "asc" } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return Response.json(formatTeam(freshGroups, members));
}

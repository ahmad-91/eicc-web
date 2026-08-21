import { prisma } from "lib/db";
import { formatTeam } from "lib/serializers";

async function loadTeam() {
  const [groups, members] = await Promise.all([
    prisma.teamGroup.findMany({
      include: { items: { orderBy: { sortOrder: "asc" } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  return formatTeam(groups, members);
}

export async function GET() {
  return Response.json(await loadTeam());
}

export async function PUT() {
  return Response.json({ message: "Use /api/team/groups" }, { status: 405 });
}

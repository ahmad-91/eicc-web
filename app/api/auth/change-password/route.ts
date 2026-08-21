import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { comparePassword, hashPassword, isAuthUser, requireAdmin } from "lib/auth";

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const current = String(body.current_password || "");
  const next = String(body.new_password || "");

  if (!current || !next || next.length < 8) {
    return Response.json({ message: "بيانات غير صالحة" }, { status: 422 });
  }

  const user = await prisma.user.findUnique({ where: { id: auth.id } });
  if (!user || !(await comparePassword(current, user.password))) {
    return Response.json({ message: "كلمة المرور الحالية غير صحيحة" }, { status: 422 });
  }

  await prisma.user.update({
    where: { id: auth.id },
    data: { password: await hashPassword(next) },
  });

  return Response.json({ message: "تم تحديث كلمة المرور" });
}

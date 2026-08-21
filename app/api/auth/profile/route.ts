import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { comparePassword, isAuthUser, requireAdmin } from "lib/auth";

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const current = String(body.current_password || "");
  if (!current) {
    return Response.json({ message: "كلمة المرور الحالية مطلوبة" }, { status: 422 });
  }

  const user = await prisma.user.findUnique({ where: { id: auth.id } });
  if (!user || !(await comparePassword(current, user.password))) {
    return Response.json({ message: "كلمة المرور الحالية غير صحيحة" }, { status: 422 });
  }

  const data: any = {};
  if ("name" in body) data.name = String(body.name || user.name);
  if ("recovery_email" in body) data.recoveryEmail = body.recovery_email || null;
  if ("avatar" in body) data.avatar = body.avatar || null;

  const updated = await prisma.user.update({ where: { id: auth.id }, data });

  return Response.json({
    message: "تم تحديث الملف الشخصي",
    user: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      recovery_email: updated.recoveryEmail,
      avatar: updated.avatar,
    },
  });
}

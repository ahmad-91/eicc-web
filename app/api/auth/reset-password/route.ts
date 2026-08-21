import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { hashPassword, isResetTokenExpired, resetTokensMatch } from "lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const token = String(body.token || "");
  const password = String(body.password || "");

  if (!email || !token || password.length < 8) {
    return Response.json({ message: "بيانات غير صالحة" }, { status: 422 });
  }

  const row = await prisma.passwordResetToken.findUnique({ where: { email } });
  if (!row || isResetTokenExpired(row.createdAt) || !resetTokensMatch(row.token, token)) {
    if (row && isResetTokenExpired(row.createdAt)) {
      await prisma.passwordResetToken.delete({ where: { email } }).catch(() => {});
    }
    return Response.json({ message: "رمز الاستعادة غير صالح" }, { status: 422 });
  }

  await prisma.user.update({
    where: { email },
    data: { password: await hashPassword(password) },
  });
  await prisma.passwordResetToken.delete({ where: { email } });

  return Response.json({ message: "تم إعادة تعيين كلمة المرور" });
}

import { NextRequest } from "next/server";
import { randomBytes } from "crypto";
import { prisma } from "lib/db";
import { hashResetToken } from "lib/auth";

export async function POST(req: NextRequest) {
  // Always return success to avoid user enumeration
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();

  if (email) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = randomBytes(32).toString("hex");
      const hashed = hashResetToken(token);
      await prisma.passwordResetToken.upsert({
        where: { email },
        update: { token: hashed, createdAt: new Date() },
        create: { email, token: hashed, createdAt: new Date() },
      });
      if (process.env.NODE_ENV !== "production") {
        console.log(`[forgot-password] token for ${email}: ${token}`);
      }
    }
  }

  return Response.json({
    message: "إذا كان البريد مسجلاً فستصلك تعليمات الاستعادة",
  });
}

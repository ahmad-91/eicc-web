import { NextRequest } from "next/server";
import { prisma } from "lib/db";
import { comparePassword, signToken } from "lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return Response.json({ message: "البريد الإلكتروني وكلمة المرور مطلوبان" }, { status: 422 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await comparePassword(password, user.password))) {
      return Response.json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" }, { status: 401 });
    }
    if (!user.isAdmin) {
      return Response.json(
        { message: "غير مصرح لك بالدخول — هذه الصفحة للمدراء فقط" },
        { status: 403 }
      );
    }
    if (user.status === "inactive") {
      return Response.json({ message: "حسابك موقوف — تواصل مع المدير" }, { status: 403 });
    }

    const token = signToken({ id: user.id, email: user.email, isAdmin: user.isAdmin });
    return Response.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    console.error("[auth/login]", err);
    return Response.json(
      { message: "تعذر الاتصال بقاعدة البيانات — تحقق من DATABASE_URL والجداول" },
      { status: 500 }
    );
  }
}

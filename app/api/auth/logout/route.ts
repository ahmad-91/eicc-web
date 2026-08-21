import { NextRequest } from "next/server";
import { isAuthUser, requireAdmin } from "lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;
  return Response.json({ message: "تم تسجيل الخروج بنجاح" });
}

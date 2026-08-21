import { NextRequest } from "next/server";
import { isAuthUser, requireAdmin } from "lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  return Response.json({
    id: auth.id,
    name: auth.name,
    email: auth.email,
    recovery_email: auth.recoveryEmail,
    is_admin: auth.isAdmin,
    avatar: auth.avatar,
    status: auth.status,
  });
}

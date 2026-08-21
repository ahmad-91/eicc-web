import { NextRequest } from "next/server";
import { isAuthUser, requireAdmin } from "lib/auth";
import { deleteMedia, uploadMedia } from "lib/upload";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return Response.json({ message: "الملف مطلوب" }, { status: 422 });
    }
    const url = await uploadMedia(file);
    return Response.json({ url });
  } catch (err: any) {
    return Response.json({ message: err?.message || "فشل الرفع" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!isAuthUser(auth)) return auth;

  const body = await req.json().catch(() => ({}));
  const result = await deleteMedia(String(body.url || ""));
  if ("error" in result) {
    return Response.json({ message: result.error }, { status: result.status });
  }
  return Response.json({ message: "تم حذف الملف" });
}

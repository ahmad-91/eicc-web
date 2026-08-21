import { v2 as cloudinary } from "cloudinary";
import { randomUUID } from "crypto";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

const IMAGE_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/ogg"]);

function configuredCloudinary() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return false;
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
  return true;
}

export async function uploadMedia(file: File): Promise<string> {
  const type = file.type || "";
  const isImage = IMAGE_TYPES.has(type);
  const isVideo = VIDEO_TYPES.has(type);
  if (!isImage && !isVideo) {
    throw new Error("نوع الملف غير مدعوم");
  }
  if (isImage && file.size > 5 * 1024 * 1024) {
    throw new Error("حجم الصورة يجب ألا يتجاوز 5MB");
  }
  if (isVideo && file.size > 100 * 1024 * 1024) {
    throw new Error("حجم الفيديو يجب ألا يتجاوز 100MB");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = (file.name.split(".").pop() || (isImage ? "jpg" : "mp4")).toLowerCase();

  if (configuredCloudinary()) {
    const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "eicc/uploads",
            resource_type: isVideo ? "video" : "image",
            public_id: `${Date.now()}-${randomUUID()}`,
          },
          (err, res) => {
            if (err || !res) reject(err || new Error("فشل الرفع"));
            else resolve(res as { secure_url: string });
          }
        )
        .end(buffer);
    });
    return result.secure_url;
  }

  const allowLocal =
    process.env.ALLOW_LOCAL_UPLOADS === "true" ||
    process.env.NODE_ENV !== "production";
  if (!allowLocal) {
    throw new Error("إعدادات Cloudinary غير مكتملة — أضفها على Netlify");
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const filename = `${Date.now()}-${randomUUID()}.${ext}`;
  await writeFile(path.join(dir, filename), buffer);
  return `/uploads/${filename}`;
}

export async function deleteMedia(url: string): Promise<{ ok: true } | { error: string; status: number }> {
  if (!url) return { error: "الرابط مطلوب", status: 400 };

  if (url.includes("res.cloudinary.com") && configuredCloudinary()) {
    try {
      const parts = url.split("/");
      const fileWithExt = parts[parts.length - 1];
      const publicId = `eicc/uploads/${fileWithExt.replace(/\.[^.]+$/, "")}`;
      const resourceType = url.includes("/video/") ? "video" : "image";
      await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
      return { ok: true };
    } catch {
      return { error: "تعذر حذف الملف", status: 404 };
    }
  }

  if (url.startsWith("/uploads/")) {
    const filename = path.basename(url.split("?")[0] || "");
    if (!filename || filename === "uploads" || filename.includes("..")) {
      return { error: "مسار غير مسموح", status: 403 };
    }
    const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
    const filePath = path.resolve(uploadsDir, filename);
    const relative = path.relative(uploadsDir, filePath);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      return { error: "مسار غير مسموح", status: 403 };
    }
    try {
      await unlink(filePath);
      return { ok: true };
    } catch {
      return { error: "الملف غير موجود", status: 404 };
    }
  }

  if (!url.includes("/uploads/")) {
    return { error: "مسار غير مسموح", status: 403 };
  }

  return { error: "الملف غير موجود", status: 404 };
}

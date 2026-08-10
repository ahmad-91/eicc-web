// ─────────────────────────────────────────────────────────────────────────────
//  FILE HANDLING — blob URL بدل base64
// ─────────────────────────────────────────────────────────────────────────────
import { uploadFile } from "../../../api/siteApi";
import { IMAGE_RULES } from "../constants";

export const localFileCache = new Map();

export const toLocalPreview = async (file) => {
  const blobUrl = URL.createObjectURL(file);
  localFileCache.set(blobUrl, file);
  return blobUrl;
};

export const uploadLocalUrl = async (url) => {
  if (!url) return url;
  if (localFileCache.has(url)) {
    const file = localFileCache.get(url);
    const serverUrl = await uploadFile(file);
    URL.revokeObjectURL(url);
    localFileCache.delete(url);
    return serverUrl;
  }
  return url; // server URL أو external URL
};

export const uploadLocalBatch = (urls) =>
  Promise.all((urls || []).map(uploadLocalUrl));

export const revokeLocalUrl = (url) => {
  if (url && localFileCache.has(url)) {
    URL.revokeObjectURL(url);
    localFileCache.delete(url);
  }
};

export const isServerUrl = (url) =>
  url && !url.startsWith("data:") && !url.startsWith("blob:");

export const validateImageFile = (file, rules = IMAGE_RULES) => {
  if (!rules.allowedTypes.includes(file.type))
    return `نوع الملف غير مدعوم (${file.type || "غير معروف"}) — المقبول: ${rules.allowedLabel}`;
  if (file.size > IMAGE_RULES.maxSizeBytes)
    return `حجم الصورة ${(file.size / 1024 / 1024).toFixed(1)} MB يتجاوز الحد الأقصى ${IMAGE_RULES.maxSizeMB} MB`;
  return null;
};


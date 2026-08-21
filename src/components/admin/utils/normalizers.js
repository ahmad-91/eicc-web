import { createProjectModel } from "../../../types/project";
import { createCertificationModel } from "types/certification";

export const normalizeProject = (raw) => createProjectModel(raw ?? {});
export const normalizeCertification = (raw) => createCertificationModel(raw ?? {});
 // utils/normalizeTeam.js
// الباك اند بيرجع كل عنصر بلغة وحدة (حسب query param locale) بشكل flat:
//   member: { id, name, country, photo, type, role }
//   group:  { id, key, title, items: [{ id, title, count }] }
// بينما الـ POST/PUT بتوقع شكل bilingual: { translations: { ar: {...}, en: {...} } }
// هاد الملف بيحول أي شكل جاي (flat أو bilingual) لشكل bilingual موحّد يلي الـ editors بتتعامل معه.

export function normalizeTeamMember(raw = {}) {
  const hasTranslations = !!raw.translations;

  const ar = hasTranslations
    ? raw.translations.ar || {}
    : { name: raw.name ?? "", country: raw.country ?? "", role: raw.role ?? "" };

  const en = hasTranslations
    ? raw.translations.en || {}
    : { name: "", country: "", role: "" };

  return {
    id: raw.id ?? null,
    photo: raw.photo ?? "",
    type: raw.type || "staff",
    sort_order: raw.sort_order ?? 0,
    translations: {
      ar: { name: ar.name ?? "", country: ar.country ?? "", role: ar.role ?? "" },
      en: { name: en.name ?? "", country: en.country ?? "", role: en.role ?? "" },
    },
  };
}

export function normalizeTeamGroupItem(raw = {}) {
  const hasTranslations = !!raw.translations;

  const ar = hasTranslations ? raw.translations.ar || {} : { title: raw.title ?? "" };
  const en = hasTranslations ? raw.translations.en || {} : { title: "" };

  return {
    id: raw.id ?? null,
    count: raw.count ?? 0,
    sort_order: raw.sort_order ?? 0,
        color: raw.color ?? "",
    icon: raw.icon ?? "",

    translations: {
      ar: { title: ar.title ?? "" },
      en: { title: en.title ?? "" },
    },
  };
}

export function normalizeTeamGroup(raw = {}) {
  const hasTranslations = !!raw.translations;

  const ar = hasTranslations ? raw.translations.ar || {} : { title: raw.title ?? "" };
  const en = hasTranslations ? raw.translations.en || {} : { title: "" };

  return {
    id: raw.id ?? null,
    key: raw.key ?? "",
    sort_order: raw.sort_order ?? 0,
    translations: {
      ar: { title: ar.title ?? "" },
      en: { title: en.title ?? "" },
    },
    items: (raw.items || []).map(normalizeTeamGroupItem),
  };
}
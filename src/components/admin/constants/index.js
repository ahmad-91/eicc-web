// ─────────────────────────────────────────────────────────────────────────────
//  CONSTANTS — LIMITS, IMAGE/VIDEO RULES, NAV, TITLES
// ─────────────────────────────────────────────────────────────────────────────
import { Home, Info, Users, Briefcase, UserRound, Phone, Star, LogOut, Award } from "lucide-react";

export const LIMITS = {
  heroDescription:        { min: 0, max: 210 },
  aboutDescription:       { min: 0, max: 455 },
  aboutFeatureDescription:{ min: 0, max: 100 },
  featureDescription:     { min: 0, max: 200 },
  serviceCardDesc:        { min: 0, max: 180 },
  stats:                  { min: 0, max: 5 },
  services:               { min: 1 },
  whyFeatures:            { exact: 4 },
  contractors:            { min: 1, max: 20 },
  clients:                { min: 1, max: 20 },
  teamGroups:              { min: 0, max: 10 },
  teamGroupItems:          { min: 0, max: 10 },
  teamMembers:            { min: 1, max: 30 },
  certifications:         { min: 0, max: 20 },
};
export const IMAGE_RULES = {
  maxSizeMB:    2,
  maxSizeBytes: 2 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/png", "image/webp"],
  allowedExts:  ".jpg, .jpeg, .png, .webp",
  allowedLabel: "JPG، PNG، WEBP، JPEG",
  hint:         "الحد الأقصى: 2 ميغابايت · الصيغ: JPG، PNG، WEBP",
};

export const VIDEO_RULES = {
  maxSizeMB:    50,
  maxSizeBytes: 50 * 1024 * 1024,
  hint:         "MP4 فقط · الحد الأقصى 50 ميغابايت",
};

export const IMAGE_RULES_WITH_VIDEO = {
  ...IMAGE_RULES,
  allowedTypes: [...IMAGE_RULES.allowedTypes, "video/mp4"],
  allowedExts:  IMAGE_RULES.allowedExts + ", .mp4",
  allowedLabel: IMAGE_RULES.allowedLabel + ", MP4",
  hint:         IMAGE_RULES.hint + "، MP4",
};

export const NAV = [
  { key: "hero",        label: "الواجهة الرئيسية", icon: Home,      emoji: "🏠" },
  { key: "about",       label: "من نحن",            icon: Info,      emoji: "ℹ️" },
  { key: "clients",     label: "العملاء",           icon: Users,     emoji: "🤝" },
  { key: "contractors", label: "المقاولون",         icon: Briefcase, emoji: "🏗️" },
  { key: "projects",    label: "المشاريع",          icon: Briefcase, emoji: "🏗️" },
 {
  key: "team", label: "الفريق", icon: UserRound, emoji: "👥",
  children: [
    { key: "team_members", label: "الأعضاء",   emoji: "👤" },
    { key: "team_groups",  label: "المجموعات", emoji: "🗂️" },
  ],
},
  { key: "certifications", label: "الشهادات",       icon: Award,     emoji: "🏆" },
  { key: "contact",     label: "التواصل",            icon: Phone,     emoji: "📞" },
  { key: "account", label: "إعدادات الحساب", emoji: "🔒" },

  { key: "logout", label: "تسجيل الخروج", icon: LogOut, emoji: "🚪" },
];
export const TITLES = {
  hero:         "الواجهة الرئيسية",
  about:        "من نحن",
  clients:      "العملاء",
  contractors:  "المقاولون",
  team_members: "أعضاء الفريق",
  team_groups:  "مجموعات الفريق",
  certifications: "الشهادات",
  contact:      "التواصل",
  account:      "إعدادات الحساب",
};// ✅ فقط الأقسام يلي بتستخدم SaveBar (شاشة واحدة بتنحفظ دفعة وحدة)
// clients / contractors / team هني list-editors بتستخدم ListEditBar بدالها
export const SIMPLE_SECTIONS = ["hero", "about", "contact","account"];
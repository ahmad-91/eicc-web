import {
  FaHome,
  FaInfoCircle,
  FaUsers,
  FaBriefcase,
  FaFolderOpen,
  FaUserFriends,
  FaUsersCog,
  FaAward,
  FaPhoneAlt,
  FaSignOutAlt,
  FaLock,
} from "react-icons/fa";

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

export const NAV_COLORS = {
  hero: "#0284c7",
  about: "#0e7490",
  clients: "#7c3aed",
  contractors: "#b45309",
  projects: "#0f766e",
  team: "#be185d",
  teamMembers: "#be185d",
  teamGroups: "#a21caf",
  certifications: "#a16207",
  contact: "#0284c7",
  account: "#0284c7",
  logout: "#b91c1c",
};

export const NAV = [
  { key: "hero",        label: "الواجهة الرئيسية", icon: FaHome,        color: NAV_COLORS.hero },
  { key: "about",       label: "من نحن",            icon: FaInfoCircle,  color: NAV_COLORS.about },
  { key: "clients",     label: "العملاء",           icon: FaUsers,       color: NAV_COLORS.clients },
  { key: "contractors", label: "المقاولون",         icon: FaBriefcase,   color: NAV_COLORS.contractors },
  { key: "projects",    label: "المشاريع",          icon: FaFolderOpen,  color: NAV_COLORS.projects },
  {
    key: "team", label: "الفريق", icon: FaUserFriends, color: NAV_COLORS.team,
    children: [
      { key: "team_members", label: "الأعضاء",   icon: FaUserFriends, color: NAV_COLORS.teamMembers },
      { key: "team_groups",  label: "المجموعات", icon: FaUsersCog,    color: NAV_COLORS.teamGroups },
    ],
  },
  { key: "certifications", label: "الشهادات",       icon: FaAward,     color: NAV_COLORS.certifications },
  { key: "contact",     label: "التواصل",            icon: FaPhoneAlt,  color: NAV_COLORS.contact },
  { key: "account", label: "إعدادات الحساب", icon: FaLock,           color: NAV_COLORS.account },
  { key: "logout", label: "تسجيل الخروج", icon: FaSignOutAlt,        color: NAV_COLORS.logout },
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
};

export const SIMPLE_SECTIONS = ["hero", "about", "contact", "account"];
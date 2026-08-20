// src/constants/navLinks.js

export const MAIN_NAV_LINKS = [
  { id: "hero",     label: "الرئيسية",   footerLabel: "الرئيسية"   },
  { id: "about",    label: "من نحن",     footerLabel: "من نحن"     },
  { id: "services", label: "خدماتنا",    footerLabel: "خدماتنا"    },
  { id: "projects", label: "مشاريعنا",   footerLabel: "مشاريعنا"   },
  { id: "contact",  label: "تواصل معنا", footerLabel: "تواصل معنا" },
];

export function isNavPageLink(link) {
  return Boolean(link.path);
}

export function navLinkHref(link) {
  return link.path ?? `/#${link.id}`;
}
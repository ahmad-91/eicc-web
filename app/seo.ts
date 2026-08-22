import type { Metadata } from "next";

export const SITE_NAME_AR = "شركة العماد المتكاملة للمقاولات";
export const SITE_NAME_EN = "EICC";

export function pageMeta(arTitle: string, enTitle: string, arDesc: string, enDesc: string): Metadata {
  return {
    title: arTitle,
    description: arDesc,
    openGraph: {
      title: `${arTitle} | ${SITE_NAME_AR}`,
      description: `${arDesc} ${enDesc}`,
      locale: "ar_SA",
      alternateLocale: ["en_US"],
      siteName: SITE_NAME_AR,
      images: [{ url: "/logo22.png", width: 512, height: 512, alt: SITE_NAME_AR }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${arTitle} | ${SITE_NAME_AR}`,
      description: arDesc,
      images: ["/logo22.png"],
    },
  };
}

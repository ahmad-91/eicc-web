import { pageMeta } from "../seo";

export const metadata = pageMeta(
  "تواصل معنا",
  "Contact",
  "تواصل مع شركة العماد المتكاملة للمقاولات لطلب عرض سعر أو استفسار.",
  "Contact EICC for a quote or inquiry.",
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

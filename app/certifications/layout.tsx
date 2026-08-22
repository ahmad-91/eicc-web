import { pageMeta } from "../seo";

export const metadata = pageMeta(
  "شهاداتنا",
  "Certifications",
  "شهادات الجودة والاعتماد لشركة العماد المتكاملة للمقاولات.",
  "Quality and compliance certifications for EICC.",
);

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

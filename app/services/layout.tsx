import { pageMeta } from "../seo";

export const metadata = pageMeta(
  "خدماتنا",
  "Services",
  "أعمال مدنية، تشطيبات، وخدمات كهروميكانيكية متكاملة من EICC.",
  "Civil works, fit-out, and electromechanical services from EICC.",
);

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

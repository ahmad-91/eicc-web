import { pageMeta } from "../seo";

export const metadata = pageMeta(
  "مشاريعنا",
  "Projects",
  "مشاريع شركة العماد المتكاملة للمقاولات في المملكة العربية السعودية.",
  "EICC contracting projects across Saudi Arabia.",
);

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

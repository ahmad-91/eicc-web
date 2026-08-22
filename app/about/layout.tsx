import { pageMeta } from "../seo";

export const metadata = pageMeta(
  "من نحن",
  "About",
  "تعرّف على قصة شركة العماد المتكاملة للمقاولات ورؤيتها ورسالتها وقيمها.",
  "Learn about EICC — our story, vision, mission, and values.",
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

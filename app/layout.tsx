import type { Metadata } from "next";
import Providers from "./providers";
import SiteShell from "./site-shell";
import "css/index.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "شركة العماد المتكاملة للمقاولات",
  description:
    "شركة العماد المتكاملة للمقاولات — أعمال مدنية، تشطيبات، وأعمال كهروميكانيكية بجودة عالية على مستوى المملكة العربية السعودية.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
        />
      </head>
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}

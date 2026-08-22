import type { Metadata, Viewport } from "next";
import Providers from "./providers";
import SiteShell from "./site-shell";
import "css/index.css";

export const dynamic = "force-dynamic";

const SITE_NAME_AR = "شركة العماد المتكاملة للمقاولات";
const SITE_DESC_AR =
  "شركة العماد المتكاملة للمقاولات — أعمال مدنية، تشطيبات، وأعمال كهروميكانيكية بجودة عالية على مستوى المملكة العربية السعودية.";
const SITE_DESC_EN =
  "EICC — civil works, fit-out, and electromechanical services across Saudi Arabia.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f1147",
};

export const metadata: Metadata = {
  title: {
    default: SITE_NAME_AR,
    template: `%s | ${SITE_NAME_AR}`,
  },
  description: SITE_DESC_AR,
  applicationName: SITE_NAME_AR,
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME_AR,
    title: SITE_NAME_AR,
    description: `${SITE_DESC_AR} ${SITE_DESC_EN}`,
    images: [{ url: "/logo22.png", width: 512, height: 512, alt: SITE_NAME_AR }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME_AR,
    description: SITE_DESC_AR,
    images: ["/logo22.png"],
  },
};

const BOOTSTRAP_SCRIPT = `(function(){try{var lng=localStorage.getItem("i18nextLng")||"ar";var isAr=lng.indexOf("en")!==0;var html=document.documentElement;html.lang=isAr?"ar":"en";html.dir=isAr?"rtl":"ltr";var theme=localStorage.getItem("alemad-theme")||localStorage.getItem("zha-theme");if(theme==="dark")html.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}

import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import heroAbout from "assets/about-fitout.jpg";

export default function CallToAction() {
  const { t } = useTranslation();
  const src = typeof heroAbout === "string" ? heroAbout : heroAbout.src;

  return (
    <section id="call-to-action" className="call-to-action">
      <Image src={src} alt={t("callToAction.title")} fill sizes="100vw" className="object-cover" />
      <div className="container max-w-7xl mx-auto text-center px-6">
        <h3 className="mb-3">{t("callToAction.title")}</h3>
        <p className="mb-4 max-w-2xl mx-auto">{t("callToAction.desc")}</p>
        <Link className="cta-btn" href="/contact">
          {t("callToAction.buttonLabel")}
        </Link>
      </div>
    </section>
  );
}

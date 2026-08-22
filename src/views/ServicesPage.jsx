import { useTranslation } from "react-i18next";
import { SectionHeading } from "components/common/SectionHeading";
import { PageHero } from "components/common/PageShell";
import { SectorsSection } from "components/services/SectorsSection";
import { ServiceCard } from "components/services/ServiceCard";
import { serviceAnchorId, serviceKeys } from "components/services/serviceData";
import heroServices from "assets/hero-services.jpg";

const LIGHTING_BRANDS = ["LEDS C4", "Salvi", "B.Lux", "Foscarini", "Mazda"];

export default function ServicesPage() {
  const { t } = useTranslation();

  return (
    <main>
      <PageHero
        image={heroServices}
        tag={t("servicesPage.hero.tag")}
        title={t("servicesPage.hero.title")}
        subtitle={t("servicesPage.hero.subtitle")}
      />

      <section className="section bg-white dark:bg-darkbg">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            align="center"
            num={t("servicesPage.services.kicker")}
            title={
              <>
                {t("servicesSection.title")} <em>{t("servicesSection.titleEm")}</em>
              </>
            }
            desc={t("servicesSection.desc")}
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceKeys.map((s, i) => (
              <ServiceCard
                key={s.key}
                serviceKey={s.key}
                icon={s.icon}
                index={i}
                id={serviceAnchorId(s.key)}
              />
            ))}
          </div>
        </div>
      </section>

      <SectorsSection />

      <section className="section bg-pale/40 dark:bg-darksurface/40">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading
            align="center"
            num={t("servicesPage.lighting.kicker")}
            title={
              <>
                {t("servicesPage.lighting.titlePrefix")}{" "}
                <em>{t("servicesPage.lighting.titleEm")}</em>
              </>
            }
            desc={t("servicesPage.lighting.desc")}
          />
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {LIGHTING_BRANDS.map((b) => (
              <span
                key={b}
                className="px-6 py-3 rounded-xl bg-white dark:bg-darksurface border border-primary/10 dark:border-white/10 font-bold text-navy dark:text-white shadow-sm"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

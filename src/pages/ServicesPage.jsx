import { useTranslation } from "react-i18next";
import { Icon, toneVars } from "components/common/Icon";
import { SectionHeading } from "components/common/SectionHeading";
import { PageHero } from "components/common/PageShell";
import { SectorsSection } from "components/services/SectorsSection";
import { serviceKeys } from "components/services/ServicesSection";
import heroServices from "assets/hero-services.jpg";

// أسماء علامات تجارية — ثابتة بالإنجليزي بالحالتين، ما بتحتاج ترجمة
const LIGHTING_BRANDS = ["LEDS C4", "Salvi", "B.Lux", "Flossirari", "Mazda"];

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

      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto">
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {serviceKeys.map((s, i) => (
              <div key={s.key} data-aos="fade-up" data-aos-delay={i * 55}>
                <div className="card-surface p-6 hover:-translate-y-1 hover:shadow-lift transition h-full">
                  <div className="tile mb-4" style={toneVars(s.tone)}>
                    <Icon name={s.icon} size={26} />
                  </div>
                  <h3 className="font-bold text-navy mb-2">
                    {t(`servicesSection.items.${s.key}.title`)}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {t(`servicesSection.items.${s.key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors / Applications — dark section */}
      <SectorsSection />

      <section className="py-[88px] px-[5%] bg-pale/40">
        <div className="max-w-[1280px] mx-auto text-center">
          <SectionHeading
            align="center"
            num={t("servicesPage.lighting.kicker")}
            title={
              <>
                {t("servicesPage.lighting.titlePrefix")} <em>{t("servicesPage.lighting.titleEm")}</em>
              </>
            }
            desc={t("servicesPage.lighting.desc")}
          />
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {LIGHTING_BRANDS.map((b) => (
              <span
                key={b}
                className="px-6 py-3 rounded-xl bg-white border border-primary/10 font-bold text-navy shadow-sm"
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
import { SectionHeading } from "../common/SectionHeading";
import { useTranslation } from "react-i18next";
import { ServiceCard } from "./ServiceCard";
import {
  HOME_SERVICE_KEYS,
  serviceAnchorId,
  serviceKeys,
} from "./serviceData";

export { serviceKeys, HOME_SERVICE_KEYS, serviceAnchorId } from "./serviceData";

export function ServicesSection() {
  const { t } = useTranslation();

  const preview = HOME_SERVICE_KEYS.map((key) =>
    serviceKeys.find((s) => s.key === key)
  ).filter(Boolean) as typeof serviceKeys;

  return (
    <section className="bg-white py-[88px] px-[5%]">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeading
          align="center"
          num={t("servicesSection.kicker")}
          title={
            <>
              {t("servicesSection.title")}{" "}
              <em>{t("servicesSection.titleEm")}</em>{" "}
              {t("servicesSection.titleSuffix")}
            </>
          }
          desc={t("servicesSection.desc")}
          buttonLabel={t("servicesSection.buttonLabel")}
          buttonTo="/services"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((s, i) => (
            <ServiceCard
              key={s.key}
              serviceKey={s.key}
              IconCmp={s.Icon}
              index={i}
              href={`/services#${serviceAnchorId(s.key)}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

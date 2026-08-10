import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { CertGrid } from "components/certifications/CertCard";
import { SectionHeading } from "components/common/SectionHeading";
import { PageHero } from "components/common/PageShell";
import AsyncWidget from "utils/AsyncWidget";
import heroCerts from "assets/hero-certifications.jpg";

import {
  fetchCertifications,
  selectCertifications,
  selectCertificationsStatus,
  selectCertificationsError,
} from "store/certificationsSlice";

const STANDARDS = [
  "STC", "SEC", "Saudi ARAMCO", "Royal Commission (RC)", "MARAFIQ", "SWCC",
  "UBC", "ARI", "AMCA", "ANSI", "ASHRAE", "ASTM", "NFPA", "NEMA", "SMACNA",
  "BSI", "DIN", "IEC", "UL",
];

export default function CertificationsPage() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const certifications = useSelector(selectCertifications);
  const status = useSelector(selectCertificationsStatus);
  const error = useSelector(selectCertificationsError);
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCertifications());
    }
  }, [status, dispatch]);

  const isoCerts = certifications.map((c, index) => {
    const tr = c.translations?.[lang] ?? c.translations?.ar ?? {};
    return {
      id: c.id,
      name: tr.name,
      subject: tr.subject,
      body: tr.body,
      number: c.number,
      issue: c.issue,
      expiry: c.expiry,
      badge: c.badge,
      image: lang === "ar" ? (c.image_ar ?? c.image_en) : (c.image_en ?? c.image_ar),
      delay: (index + 1) * 100,
    };
  });

  return (
    <main>
      <PageHero
        image={heroCerts}
        tag={t("certPage.hero.tag")}
        title={t("certPage.hero.title")}
        subtitle={t("certPage.hero.subtitle")}
      />

      {/* ISO cards */}
      <section className="  bg-gradient-to-br from-white via-pale to-white">
        <div className="max-w-8xl mx-auto">
          <AsyncWidget
            loading={status === "loading" || status === "idle"}
            error={status === "failed" ? error : null}
            dataList={isoCerts.length}
            skeleton={
              <div className="mt-8 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-100 rounded-xl bg-slate-100 animate-pulse" />
                ))}
              </div>
            }
          >
            <CertGrid items={isoCerts} />
          </AsyncWidget>
        </div>
      </section>

      {/* Standards
      <section className="  bg-pale/40">
        <div className="max-w-8xl mx-auto text-center">
          <SectionHeading
            align="center"
            num={t("certPage.standards.kicker")}
            title={
              <>
                {t("certPage.standards.titlePrefix")} <em>{t("certPage.standards.titleEm")}</em>
              </>
            }
            desc={t("certPage.standards.desc")}
          />
          <div className="flex flex-wrap gap-2 justify-center mt-8">
            {STANDARDS.map((s, i) => (
              <span
                key={s}
                data-aos="fade-up"
                data-aos-delay={i * 30}
                className="text-sm px-4 py-2 rounded-full bg-white border border-primary/15 font-semibold text-navy shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section> */}
    </main>
  );
}
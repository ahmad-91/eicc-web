import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { SectionHeading } from "../common/SectionHeading";
import { CertGrid } from "components/certifications/CertCard";
import { Link } from "react-router-dom";
import AsyncWidget from "utils/AsyncWidget";

import {
  fetchCertifications,
  selectCertifications,
  selectCertificationsStatus,
  selectCertificationsError,
} from "store/certificationsSlice";
import { CertCardSkeleton } from "skelton/CertCardSkeleton";

export function CertificationsPreviewSection() {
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

  const isoCerts = certifications.slice(0, 3).map((c, index) => {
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
    <section className="    ">
      <div className="max-w-8xl mx-auto">
        <SectionHeading
          num={t("certPreview.kicker")}
          title={
            <>
              {t("certPreview.titlePrefix")} <em>{t("certPreview.titleEm")} {t("certPreview.titleSuffix")}</em>
            </>
          }
          desc={t("certPreview.desc")}
          buttonLabel={t("certPreview.buttonLabel")}
          buttonTo="/certifications"
        />

        <AsyncWidget
          loading={status === "loading" || status === "idle"}
          error={status === "failed" ? error : null}
          dataList={isoCerts.length}
          skeleton={
            <div className="mt-8 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
<CertCardSkeleton/>              ))}
            </div>
          }
        >
          <Link to="/certifications" className="block">
            <CertGrid
              items={isoCerts}
              fields={["number", "issue", "expiry", "body"]}
            />
          </Link>
        </AsyncWidget>
      </div>
    </section>
  );
}
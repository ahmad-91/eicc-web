import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Icon } from "components/common/Icon";
import { Kicker } from "components/common/SectionHeading";
import AsyncWidget from "utils/AsyncWidget";
import {
  fetchAbout,
  selectAbout,
  selectAboutLoading,
  selectAboutError,
} from "store/aboutSlice";
import { VmvSkeleton } from "skelton/zhaakelton";
import * as HiIcons from "react-icons/hi2";
import * as BsIcons from "react-icons/bs";

const AllIcons = { ...HiIcons, ...BsIcons };

export function VmvSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "ar" ? "ar" : "en";

  const about = useSelector(selectAbout);
  const loading = useSelector(selectAboutLoading);
  const error = useSelector(selectAboutError);

  const tr = about?.translations?.[locale] || {};
  const vision = tr.vision || {};
  const mission = tr.mission || {};
  const values = tr.values || {};

  const visionImage = about?.vision_image || null;
  const missionImage = about?.mission_image || null;
  const valuesImage = about?.values_image || null;

  const rawIcons = about?.value_icons || [];
  const valueItems = (values.items || []).map((item, i) => ({
    ...item,
    icon: rawIcons[i]?.icon ?? rawIcons[i] ?? null,
  }));
  console.log("locale:", locale);
  console.log("about:", about);
  console.log("tr:", tr);
  console.log("vision:", vision);


   const isRtl = i18n.language === "ar";

  const aosDirection = isRtl ? "fade-left" : "fade-right";

  return (
    <section className=" section bg-white">
      <div className="max-w-8xl mx-auto">
        <AsyncWidget loading={loading} error={error} skeleton={<VmvSkeleton />}>
          <div className="vmv-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="sticky-card bg-white reveal"
              data-aos={aosDirection} data-aos-delay={0}>
              <div className="sticky-card-head">
                <div className="vmv-icon style-a">
                  <i class="bi bi-gem"></i>
                </div>
                <div>
                  <h3 className="vmv-title">
                    {vision.title || t("vmv.vision.title")}
                  </h3>
                </div>
              </div>
              <p className="vmv-body">
                {vision.description || t("vmv.vision.body")}{" "}
              </p>
            </article>
            {/* الرؤية */}
            <article className="sticky-card reveal"
             data-aos={aosDirection} data-aos-delay={150}>
              <div className="sticky-card-head">
                <div className="vmv-icon style-a">
                  <i class="bi bi-bullseye"></i>
                </div>
                <div>
                  <h3 className="vmv-title">
                    {mission.title || t("vmv.mission.title")}
                  </h3>
                </div>
              </div>
              <p className="vmv-body">
                {vision.description || t("vmv.mission.body")}{" "}
              </p>
            </article>

            <article className="sticky-card reveal"
             data-aos={aosDirection} data-aos-delay={250}>
              <div className="sticky-card-head">
                <div className="vmv-icon style-a">
                  <i class="bi bi-shield-check"></i>
                </div>
                <div>
                  <h3 className="vmv-title">
                    {values.title || t("vmv.values.title")}
                  </h3>
                </div>
              </div>
              <p className="vmv-body">
                {vision.description || t("vmv.values.body")}{" "}
              </p>

              {/* عناصر القيم من الباك — fallback للـ chips الثابتة */}
              {valueItems.length > 0 ? (
                <div className="vmv-chips">
                  {valueItems.map((item, i) => {
                    const IconComp = item.icon && AllIcons[item.icon];
                    return (
                      <span key={i} className="vmv-chip flex flex-row gap-1">
                        {IconComp && <IconComp size={13} />}
                        {item.description}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <div className="vmv-chips">
                  <span className="vmv-chip flex flex-row  gap-1">
                    <Icon name="target" size={13} />
                    {t("vmv.values.chips.professionalism")}
                  </span>
                  <span className="vmv-chip flex flex-row gap-1">
                    <Icon name="check" size={13} />
                    {t("vmv.values.chips.transparency")}
                  </span>
                  <span className="vmv-chip flex flex-row gap-1">
                    <Icon name="bulb" size={13} />
                    {t("vmv.values.chips.innovation")}
                  </span>
                  <span className="vmv-chip flex flex-row gap-1">
                    <Icon name="shield" size={13} />
                    {t("vmv.values.chips.safety")}
                  </span>
                  <span className="vmv-chip flex flex-row gap-1">
                    <Icon name="leaf" size={13} />
                    {t("vmv.values.chips.sustainability")}
                  </span>
                </div>
              )}
            </article>
          </div>
        </AsyncWidget>
      </div>
    </section>
  );
}

import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Gem, Target, ShieldCheck } from "lucide-react";
import { Icon } from "components/common/Icon";
import { SectionHeading } from "components/common/SectionHeading";
import AsyncWidget from "utils/AsyncWidget";
import {
  selectAbout,
  selectAboutLoading,
  selectAboutError,
} from "store/aboutSlice";
import { VmvSkeleton } from "skelton/zhaakelton";
import * as HiIcons from "react-icons/hi2";
import * as BsIcons from "react-icons/bs";

const AllIcons = { ...HiIcons, ...BsIcons };

const CARD_ICONS = {
  vision: Gem,
  mission: Target,
  values: ShieldCheck,
};

export function VmvSection() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language?.startsWith("ar") ? "ar" : "en";

  const about = useSelector(selectAbout);
  const loading = useSelector(selectAboutLoading);
  const error = useSelector(selectAboutError);

  const tr = about?.translations?.[locale] || {};
  const vision = tr.vision || {};
  const mission = tr.mission || {};
  const values = tr.values || {};

  const rawIcons = about?.value_icons || [];
  const valueItems = (values.items || []).map((item, i) => ({
    ...item,
    icon: rawIcons[i]?.icon ?? rawIcons[i] ?? null,
  }));

  const isRtl = i18n.language?.startsWith("ar");
  const aosDirection = isRtl ? "fade-left" : "fade-right";

  const cards = [
    {
      key: "vision",
      title: vision.title || t("vmv.vision.title"),
      body: vision.description || t("vmv.vision.body"),
    },
    {
      key: "mission",
      title: mission.title || t("vmv.mission.title"),
      body: mission.description || t("vmv.mission.body"),
    },
    {
      key: "values",
      title: values.title || t("vmv.values.title"),
      body: values.description || t("vmv.values.body"),
    },
  ];

  return (
    <section className="section bg-cream dark:bg-darkbg">
      <div className="max-w-8xl mx-auto">
        <SectionHeading
          align="center"
          title={
            <>
              {t("vmv.titlePrefix")} <em>{t("vmv.titleEm")}</em>
            </>
          }
        />

        <AsyncWidget loading={loading} error={error} skeleton={<VmvSkeleton />}>
          <div className="vmv-grid">
            {cards.map((card, index) => {
              const CardIcon = CARD_ICONS[card.key];
              return (
                <article
                  key={card.key}
                  className="sticky-card bg-white dark:bg-darksurface reveal"
                  data-aos={aosDirection}
                  data-aos-delay={index * 120}
                >
                  <div className="sticky-card-head">
                    <div className="vmv-icon style-a">
                      <CardIcon size={22} strokeWidth={1.8} aria-hidden />
                    </div>
                    <h3 className="vmv-title">{card.title}</h3>
                  </div>
                  <p className="vmv-body">{card.body}</p>

                  {card.key === "values" &&
                    (valueItems.length > 0 ? (
                      <div className="vmv-chips">
                        {valueItems.map((item, i) => {
                          const IconComp = item.icon && AllIcons[item.icon];
                          return (
                            <span key={i} className="vmv-chip flex flex-row items-center gap-1">
                              {IconComp && <IconComp size={13} />}
                              {item.description}
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="vmv-chips">
                        <span className="vmv-chip flex flex-row items-center gap-1">
                          <Icon name="target" size={13} />
                          {t("vmv.values.chips.professionalism")}
                        </span>
                        <span className="vmv-chip flex flex-row items-center gap-1">
                          <Icon name="check" size={13} />
                          {t("vmv.values.chips.transparency")}
                        </span>
                        <span className="vmv-chip flex flex-row items-center gap-1">
                          <Icon name="bulb" size={13} />
                          {t("vmv.values.chips.innovation")}
                        </span>
                        <span className="vmv-chip flex flex-row items-center gap-1">
                          <Icon name="shield" size={13} />
                          {t("vmv.values.chips.safety")}
                        </span>
                        <span className="vmv-chip flex flex-row items-center gap-1">
                          <Icon name="leaf" size={13} />
                          {t("vmv.values.chips.sustainability")}
                        </span>
                      </div>
                    ))}
                </article>
              );
            })}
          </div>
        </AsyncWidget>
      </div>
    </section>
  );
}

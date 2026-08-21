import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Award, Building2, ShieldCheck, Layers } from "lucide-react";
import { Kicker, SectionHeading } from "../common/SectionHeading";
import { Icon } from "../common/Icon";
import AsyncWidget from "utils/AsyncWidget";
import {
  fetchAbout,
  selectAbout,
  selectAboutLoading,
  selectAboutError,
} from "../../store/aboutSlice";
import { AboutPreviewSkeleton } from "skelton/zhaakelton";

const STAT_ICONS = {
  award: Award,
  building: Building2,
  "shield-check": ShieldCheck,
  layers: Layers,
};

const STAT_KEYS = [
  { key: "award", icon: "award" },
  { key: "building", icon: "building" },
  { key: "layers", icon: "layers" },
];

export function AboutPreviewSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const locale = i18n.language?.startsWith("ar") ? "ar" : "en";

  const about = useSelector(selectAbout);
  const loading = useSelector(selectAboutLoading);
  const error = useSelector(selectAboutError);

  useEffect(() => {
    dispatch(fetchAbout());
  }, [dispatch]);

  const tr = about?.translations?.[locale] || {};
  const title = tr.title || "";
  const desc = tr.description || "";
  const image = about?.images?.[0] || null;

  const stats = about?.stats
    ? [
        { value: `${about.stats.years}+`, icon: "award" },
        { value: `${about.stats.services}+`, icon: "building" },
        { value: `${about.stats.projects}+`, icon: "layers" },
      ]
    : STAT_KEYS.map((s) => ({ value: "—", icon: s.icon }));

  return (
    <AsyncWidget
      loading={loading}
      error={error}
      skeleton={<AboutPreviewSkeleton />}
    >
      <section className=" bg-white  ">
        <div className="max-w-8xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* الصورة */}
          <div className="order-2 md:order-2 relative" data-aos="fade-left">
            {image && (
              <img
                src={image}
                alt={t("aboutPreview.images.team")}
                className="w-full h-120 object-cover rounded-3xl shadow-lift"
              />
            )}

            {/* شارة ISO */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-lift px-4 py-3 flex items-center gap-3 max-w-[240px]">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div className="text-start">
                <div className="font-bold text-sm text-slate-700">
                  {t("aboutPreview.certifiedBadge.title")}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                 {about?.isoCertificate}
                </div>
              </div>
            </div>
          </div>
          {/* النص */}
          <div className="order-1 md:order-1" data-aos="fade-right">
<SectionHeading
  title={
    <span
      dangerouslySetInnerHTML={{ __html: title }}
    />
  }
 />            <p className="section-desc mx-0 mt-6 text-right">{desc}</p>
            {/* الإحصائيات */}
            <div className=" " data-aos="zoom-in" data-aos-delay={100}>
              <div className="mt-8   grid grid-cols-3 gap-2 bg-white/50 p-4 rounded-3xl shadow-soft">
                {stats.map((s, i) => {
                  const StatIcon = STAT_ICONS[s.icon] || Award;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-xl p-4"
                    >
                      <StatIcon size={30} className="text-primary shrink-0" />
                      <div className="text-start">
                        <div className="font-bold text-2xl text-navy leading-none">
                          {s.value}
                        </div>
                        <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {t(`aboutPreview.stats.${s.icon}`)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>{" "}
        </div>
      </section>
    </AsyncWidget>
  );
}

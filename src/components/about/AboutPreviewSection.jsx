import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { Award, Building2, ShieldCheck, Layers } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";
import AsyncWidget from "utils/AsyncWidget";
import {
  fetchAbout,
  selectAbout,
  selectAboutStatus,
  selectAboutError,
} from "../../store/aboutSlice";
import { AboutPreviewSkeleton } from "skelton/zhaakelton";

const STAT_ICONS = {
  award: Award,
  building: Building2,
  layers: Layers,
};

function StatCell({ icon, value, label }) {
  const StatIcon = STAT_ICONS[icon] || Award;

  return (
    <div className="flex flex-col items-center justify-center text-center gap-2 sm:gap-3 px-3 py-6 sm:px-4 sm:py-8 md:py-10">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary dark:bg-sky/15 dark:text-sky flex items-center justify-center shrink-0">
        <StatIcon size={22} strokeWidth={1.8} aria-hidden />
      </div>
      <p
        className="font-bold text-3xl md:text-[2.15rem] text-navy dark:text-white tabular-nums leading-none"
        dir="ltr"
      >
        <span className="text-primary dark:text-sky">+</span>
        {value}
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[2.6em] max-w-[11rem]">
        {label}
      </p>
    </div>
  );
}

export function AboutPreviewSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const locale = i18n.language?.startsWith("ar") ? "ar" : "en";

  const about = useSelector(selectAbout);
  const status = useSelector(selectAboutStatus);
  const error = useSelector(selectAboutError);

  useEffect(() => {
    dispatch(fetchAbout());
  }, [dispatch]);

  const tr = about?.translations?.[locale] || {};
  const title = tr.title || t("aboutPreview.title");
  const desc = tr.description || t("aboutPage.hero.subtitle", { name: t("aboutPage.companyName") });
  const image = about?.images?.[0] || null;
  const iso = about?.isoCertificate || t("aboutPreview.certifiedBadge.subtitle");

  const stats = [
    { key: "award", icon: "award", value: about?.stats?.years ?? 0 },
    { key: "building", icon: "building", value: about?.stats?.projects ?? 0 },
    { key: "layers", icon: "layers", value: about?.stats?.services ?? 0 },
  ];

  return (
    <AsyncWidget
      status={status}
      error={error}
      skeleton={<AboutPreviewSkeleton />}
    >
      <section className="section bg-white dark:bg-darkbg">
        <div className="max-w-7xl mx-auto">
          <div
            className={
              image
                ? "grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                : "max-w-3xl mx-auto text-center"
            }
          >
            <div data-aos="fade-up">
              <SectionHeading
                align={image ? "start" : "center"}
                title={
                  <span>{String(title).replace(/<[^>]+>/g, "")}</span>
                }
                desc={desc}
              />
            </div>

            {image && (
              <div className="relative" data-aos="fade-up" data-aos-delay={80}>
                <Image
                  src={image}
                  alt={t("aboutPreview.images.team")}
                  width={960}
                  height={640}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-[240px] sm:h-[320px] md:h-[400px] lg:h-[460px] object-cover rounded-2xl sm:rounded-3xl"
                  unoptimized={typeof image === "string" && image.startsWith("http") && !image.includes("cloudinary")}
                />
                {iso && (
                  <div className="absolute bottom-3 start-3 sm:bottom-5 sm:start-5 bg-white dark:bg-darksurface rounded-2xl shadow-lift px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3 max-w-[min(250px,calc(100%-1.5rem))]">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary dark:bg-sky/15 dark:text-sky flex items-center justify-center shrink-0">
                      <ShieldCheck size={20} />
                    </div>
                    <div className="text-start min-w-0">
                      <div className="font-bold text-sm text-navy dark:text-white">
                        {t("aboutPreview.certifiedBadge.title")}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 truncate">
                        {iso}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            className="mt-12 lg:mt-16 rounded-3xl border border-primary/10 dark:border-white/10 bg-cream/80 dark:bg-darksurface shadow-soft overflow-hidden"
            data-aos="fade-up"
            data-aos-delay={120}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3">
              {stats.map((s, i) => (
                <div
                  key={s.key}
                  className={
                    i > 0
                      ? "border-t sm:border-t-0 sm:border-s border-primary/10 dark:border-white/10"
                      : ""
                  }
                >
                  <StatCell
                    icon={s.icon}
                    value={s.value}
                    label={t(`aboutPreview.stats.${s.icon}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AsyncWidget>
  );
}

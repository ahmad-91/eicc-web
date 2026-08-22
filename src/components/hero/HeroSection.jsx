import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { isVideo } from "functions/IsVideo";
import { Icon } from "components/common/Icon";
import AsyncWidget     from "utils/AsyncWidget";
 
import {
  fetchHero,
  selectHero,
  selectHeroLoading,
  selectHeroError,
} from "store/heroSlice";

// ─── sub-components ──────────────────────────────────────────────────────────
export function HeroSectionSkeleton() {
  return (
    <section className="relative min-h-[100vh] flex items-end overflow-hidden pb-0 bg-navy animate-pulse">
      <div className="relative z-10 max-w-[1280px] mx-auto px-[5%] py-24 w-full">
        <div className="h-6 w-40 rounded-full bg-white/20 mb-6" />
        <div className="h-14 w-3/4 rounded bg-white/20 mb-4" />
        <div className="h-14 w-1/2 rounded bg-white/20 mb-8" />
        <div className="h-5 w-2/3 rounded bg-white/10 mb-2" />
        <div className="h-5 w-1/2 rounded bg-white/10 mb-10" />
        <div className="flex gap-4">
          <div className="h-14 w-40 rounded-xl bg-white/20" />
          <div className="h-14 w-40 rounded-xl bg-white/10" />
        </div>
      </div>
    </section>
  );
}
 
// ─── main ────────────────────────────────────────────────────────────────────

export function HeroSection() {
  const { t, i18n } = useTranslation();
    const isRtl = i18n.language?.startsWith("ar");
  
  const dispatch  = useDispatch();
  const lang      = i18n.language?.startsWith("ar") ? "ar" : "en";

  const hero    = useSelector(selectHero);
  const loading = useSelector(selectHeroLoading);
  const error   = useSelector(selectHeroError);

  const videoRef = useRef(null);

  useEffect(() => {
    dispatch(fetchHero());
  }, [dispatch]);

  // صورة/فيديو — يرجع للـ asset المحلي لو ما في داتا بعد
  const mediaUrl = hero?.image ?? null;
  const bgVideo = hero?.video || (isVideo(mediaUrl) ? mediaUrl : null);
  const bgImage = bgVideo ? null : mediaUrl;
  const autoplay = hero?.videoAutoplay ?? true;

  const tr          = hero?.translations?.[lang] ?? {};
  const companyVars = {
    founded: t("company.founded"),
    founder: t("company.founder"),
    founderExp: t("company.founderExp"),
  };
  const title       = tr.title       ?? t("company.name");
  const description = tr.description ?? t("heroSection.description", companyVars);
  const stats       = hero?.stats    ?? [];

  return (
    <AsyncWidget
      loading={loading}
      error={error}
      skeleton={<HeroSectionSkeleton />}
      dataList={hero ? 1 : 0}
    >
<div className="relative min-h-[100vh] flex items-end  overflow-hidden pb-0">
        {/* ── خلفية: فيديو أو صورة ── */}
        {bgVideo ? (
          <video
            ref={videoRef}
            src={bgVideo}
            autoPlay={autoplay}
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover hero-zoom"
          />
        ) : bgImage ? (
          <img
            src={bgImage}
            alt={title}
            width={1600}
            height={1024}
            className="absolute inset-0 w-full h-full object-cover hero-zoom"
          />
        ) : null}

        {/* التدرج بياخد اتجاهه من اللغة: عربي = من اليسار (تحت النص)، إنجليزي = من اليمين */}
        <div
          className={
            lang === "ar"
              ? "absolute inset-0 bg-gradient-to-l from-navy via-navy/70 to-navy/20"
              : "absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-navy/20"
          }
        />
        <div className="hero-light-sweep" aria-hidden />

        {/* ── محتوى ── */}
        <section className="relative z-10 max-w-7xl mx-auto   w-full">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-skylight/20 text-skylight text-xs font-bold mb-6 ring-1 ring-skylight/40">
            <span className="w-2 h-2 rounded-full bg-skylight" />
            {t("heroSection.badge", companyVars)}
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 max-w-4xl">
            <span className="title-sweep"   data-aos={isRtl ? "wipe-right" : "wipe-left"}
>
              {title}
            </span>
          </h1>

          <p className="text-white/80 max-w-2xl text-lg leading-loose mb-8"
          data-aos={isRtl ? "wipe-right" : "wipe-left"}>
            {description}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-skylight text-navy font-bold hover:bg-white transition"
            >
              <Icon name="briefcase" size={18} /> {t("heroSection.viewProjects")}
            </a>
            <a href="/contact" className="btn-outline-light">
              <Icon name="send" size={18} /> {t("heroSection.requestQuote")}
            </a>
          </div>

          {/* ── stats strip ── */}
           
        </section>
      </div>
    </AsyncWidget>
  );
}
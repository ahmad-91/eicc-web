import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";

import { isVideo } from "functions/IsVideo";
import { Icon } from "components/common/Icon";
import AsyncWidget from "utils/AsyncWidget";

import {
  fetchHero,
  selectHero,
  selectHeroLoading,
  selectHeroError,
} from "store/heroSlice";
import { selectAbout } from "store/aboutSlice";

const FALLBACK_HERO = "/assets/hero.jpg";

function mediaSrc(value) {
  if (!value) return null;
  return typeof value === "object" && value.src ? value.src : value;
}

function heroStillSrc(hero) {
  const image = mediaSrc(hero?.image);
  if (image && !isVideo(image)) return image;
  return FALLBACK_HERO;
}

function isRemoteUnoptimized(src) {
  return typeof src === "string" && src.startsWith("http") && !src.includes("cloudinary");
}

function HeroStill({ src, animate }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      priority
      sizes="100vw"
      className={`object-cover object-center ${animate ? "hero-zoom" : ""}`}
      unoptimized={isRemoteUnoptimized(src)}
    />
  );
}

function HeroOverlay({ rtl }) {
  return (
    <div
      className={
        rtl
          ? "absolute inset-0 bg-gradient-to-l from-navy via-navy/80 to-navy/35"
          : "absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/35"
      }
      aria-hidden
    />
  );
}

export function HeroSectionSkeleton() {
  return (
    <section className="hero-block relative min-h-[70vh] md:min-h-[88vh] flex items-center overflow-hidden bg-navy">
      <HeroStill src={FALLBACK_HERO} animate={false} />
      <HeroOverlay rtl />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-24 w-full animate-pulse">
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

export function HeroSection() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const hero = useSelector(selectHero);
  const about = useSelector(selectAbout);
  const loading = useSelector(selectHeroLoading);
  const error = useSelector(selectHeroError);

  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    dispatch(fetchHero());
  }, [dispatch]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const stillSrc = heroStillSrc(hero);
  const cmsImage = mediaSrc(hero?.image);
  const bgVideo = mediaSrc(hero?.video) || (isVideo(cmsImage) ? cmsImage : null);
  const showVideo = Boolean(bgVideo) && !reduceMotion;
  const autoplay = (hero?.videoAutoplay ?? true) && !reduceMotion;

  const tr = hero?.translations?.[lang] ?? {};
  const companyVars = {
    founded: t("company.founded"),
    founder: t("company.founder"),
    founderExp: t("company.founderExp"),
  };
  const title = tr.title ?? t("company.name");
  const description = tr.description ?? t("heroSection.description", companyVars);

  const stats = [
    { value: about?.stats?.years ?? hero?.stats?.[0]?.value, label: t("aboutPreview.stats.award") },
    { value: about?.stats?.projects ?? hero?.stats?.[1]?.value, label: t("aboutPreview.stats.building") },
    { value: about?.isoCertificate ? "ISO" : about?.stats?.services, label: about?.isoCertificate || t("aboutPreview.stats.layers") },
  ].filter((s) => s.value !== undefined && s.value !== null && s.value !== "");

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <AsyncWidget
      loading={loading}
      error={error}
      skeleton={<HeroSectionSkeleton />}
      dataList={hero ? 1 : 0}
    >
      <section className="hero-block relative min-h-[70vh] md:min-h-[88vh] flex items-center overflow-hidden bg-navy">
        <HeroStill src={stillSrc} animate={!reduceMotion && !showVideo} />

        {showVideo && (
          <video
            ref={videoRef}
            src={bgVideo}
            poster={stillSrc}
            autoPlay={autoplay}
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        <HeroOverlay rtl={lang === "ar"} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-28 w-full">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-skylight/20 text-skylight text-xs font-bold mb-6 ring-1 ring-skylight/40">
            <span className="w-2 h-2 rounded-full bg-skylight" />
            {t("heroSection.badge", companyVars)}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl">
            {title}
          </h1>

          <p className="text-white/90 max-w-2xl text-lg leading-relaxed mb-8">
            {description}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[14px] bg-skylight text-navy font-bold hover:bg-white transition-colors"
            >
              <Icon name="briefcase" size={18} /> {t("heroSection.viewProjects")}
            </Link>
            <Link href="/contact" className="btn-outline-light">
              <Icon name="send" size={18} /> {t("heroSection.requestQuote")}
            </Link>
          </div>

          {stats.length > 0 && (
            <ul className="flex flex-wrap gap-8 text-white">
              {stats.map((s) => (
                <li key={s.label}>
                  <p className="text-2xl font-bold tabular-nums" dir="ltr">
                    {String(s.value).match(/iso/i) ? s.value : `+${s.value}`}
                  </p>
                  <p className="text-sm text-white/85 mt-1">{s.label}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {showVideo && (
          <button
            type="button"
            className="hero-media-toggle"
            onClick={toggleVideo}
            aria-pressed={!paused}
          >
            {paused ? t("a11y.playVideo") : t("a11y.pauseVideo")}
          </button>
        )}
      </section>
    </AsyncWidget>
  );
}

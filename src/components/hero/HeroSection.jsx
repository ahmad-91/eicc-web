import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";

import { isVideo } from "functions/IsVideo";
import { Icon } from "components/common/Icon";
import AsyncWidget from "utils/AsyncWidget";
import { SkBlock, SkLine } from "skelton/zhaakelton";

import {
  fetchHero,
  selectHero,
  selectHeroStatus,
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

function HeroStill({ src, animate, onLoad }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      priority
      sizes="100vw"
      className={`object-cover object-center ${animate ? "hero-zoom" : ""}`}
      unoptimized={isRemoteUnoptimized(src)}
      onLoad={onLoad}
    />
  );
}

function HeroOverlay({ rtl }) {
  return (
    <div
      className={`hero-overlay ${rtl ? "is-rtl" : "is-ltr"}`}
      aria-hidden
    />
  );
}

export function HeroSectionSkeleton() {
  const { i18n } = useTranslation();
  const rtl = i18n.language?.startsWith("ar");

  return (
    <section
      className="hero-block relative min-h-[32rem] sm:min-h-[70svh] lg:min-h-[88svh] flex items-center overflow-hidden bg-navy"
      aria-hidden
    >
      <span className="sk sk-on-dark absolute inset-0 !rounded-none" />
      <HeroStill src={FALLBACK_HERO} animate={false} />
      <HeroOverlay rtl={rtl} />
      <div className="hero-inner">
        <SkLine w="11rem" h="32px" rounded="999px" className="sk-on-dark mb-5 sm:mb-6" />
        <SkLine w="75%" h="40px" rounded="12px" className="sk-on-dark mb-3 max-w-3xl" />
        <SkLine w="50%" h="40px" rounded="12px" className="sk-on-dark mb-6 sm:mb-8 max-w-xl" />
        <SkLine w="66%" h="16px" rounded="8px" className="sk-on-dark mb-2 max-w-2xl" />
        <SkLine w="50%" h="16px" rounded="8px" className="sk-on-dark mb-8 sm:mb-10 max-w-lg" />
        <div className="hero-actions">
          <SkBlock w="10rem" h="48px" rounded="14px" className="sk-on-dark" />
          <SkBlock w="10rem" h="48px" rounded="14px" className="sk-on-dark" />
        </div>
        <div className="hero-stats">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <SkLine w="4.5rem" h="28px" rounded="8px" className="sk-on-dark" />
              <SkLine w="6rem" h="14px" rounded="6px" className="sk-on-dark" />
            </div>
          ))}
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
  const status = useSelector(selectHeroStatus);
  const error = useSelector(selectHeroError);

  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [stillReady, setStillReady] = useState(false);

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

  useEffect(() => {
    setStillReady(false);
  }, [stillSrc]);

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
      status={status}
      error={error}
      skeleton={<HeroSectionSkeleton />}
    >
      <section className="hero-block relative min-h-[32rem] sm:min-h-[70svh] lg:min-h-[88svh] flex items-center overflow-hidden bg-navy">
        {!stillReady && (
          <span className="sk sk-on-dark absolute inset-0 !rounded-none" aria-hidden />
        )}
        <HeroStill
          src={stillSrc}
          animate={!reduceMotion && !showVideo}
          onLoad={() => setStillReady(true)}
        />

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

        <div className="hero-inner">
          <span className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-skylight/20 text-skylight text-[11px] sm:text-xs font-bold mb-4 sm:mb-6 ring-1 ring-skylight/40">
            <span className="w-2 h-2 rounded-full bg-skylight shrink-0" />
            {t("heroSection.badge", companyVars)}
          </span>

          <h1 className="hero-title text-white mb-4 sm:mb-6">
            {title}
          </h1>

          <p className="hero-copy text-white/90 mb-6 sm:mb-8">
            {description}
          </p>

          <div className="hero-actions">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-[14px] bg-skylight text-navy font-bold hover:bg-white transition-colors"
            >
              <Icon name="briefcase" size={18} /> {t("heroSection.viewProjects")}
            </Link>
            <Link href="/contact" className="btn-outline-light">
              <Icon name="send" size={18} /> {t("heroSection.requestQuote")}
            </Link>
          </div>

          {stats.length > 0 && (
            <ul className="hero-stats text-white">
              {stats.map((s) => (
                <li key={s.label} className="min-w-0">
                  <p className="text-xl sm:text-2xl font-bold tabular-nums" dir="ltr">
                    {String(s.value).match(/iso/i) ? s.value : `+${s.value}`}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1 leading-snug">{s.label}</p>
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

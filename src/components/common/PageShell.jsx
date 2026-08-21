import React from "react";
import { Icon } from "components/common/Icon";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export function PageHero({ title, subtitle, tag, image, crumb, breadcrumb }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language?.startsWith("ar") || i18n.dir() === "rtl";

  // بالـ RTL: البريدكرمب بيجي من اليمين (fade-right)
  // بالـ LTR: بيجي من الشمال (fade-left)
  const crumbDirection = isRTL ? "fade-right" : "fade-left";

  const renderCrumbs = () => {
    if (breadcrumb?.length) {
      return breadcrumb.map((item, i) => {
        const isLast = i === breadcrumb.length - 1;
        return (
          <React.Fragment key={i}>
            <span className="opacity-40 select-none">/</span>
            {item.onClick ? (
              <button
                onClick={item.onClick}
                className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className={`font-bold ${isLast ? "text-skylight" : "text-white/80"}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      });
    }

    return (
      <>
        <span className="opacity-40 select-none">/</span>
        <span className="text-skylight font-bold">{crumb ?? title}</span>
      </>
    );
  };

  return (
    <section className="relative overflow-hidden text-white py-24 md:py-32 px-[5%]">
      {/* Background */}
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover hero-zoom"
          aria-hidden
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-primary to-navy" />
      )}

      {/* Overlays */}
      <div className="absolute inset-0 page-hero-overlay" aria-hidden />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #a5b4fc 0, transparent 40%), radial-gradient(circle at 80% 70%, #6366f1 0, transparent 40%)",
        }}
        aria-hidden
      />
      <div className="hero-light-sweep" aria-hidden />

      {/* Content */}
      <div className="relative max-w-[1280px] mx-auto flex flex-col items-center text-center">

        {tag && (
          <span
            className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-skylight text-xs font-bold mb-5 ring-1 ring-skylight/40 backdrop-blur"
            data-aos="fade-down"
            data-aos-duration="600"
            data-aos-delay="0"
            data-aos-offset="-500"
            data-aos-once="true"
          >
            {tag}
          </span>
        )}

        <h1
          className="text-4xl md:text-6xl font-extrabold mb-4"
          data-aos="zoom-in"
          data-aos-duration="700"
          data-aos-delay="150"
          data-aos-offset="-500"
          data-aos-once="true"
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="max-w-2xl mx-auto text-white/85 leading-loose"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-delay="300"
            data-aos-offset="-500"
            data-aos-once="true"
          >
            {subtitle}
          </p>
        )}

        <nav
          className="crumb mt-8 inline-flex items-center gap-2 text-xs md:text-sm text-white/70 bg-white/10 backdrop-blur px-4 py-2 rounded-full ring-1 ring-white/20"
          data-aos={crumbDirection}
          data-aos-duration="600"
          data-aos-delay="450"
          data-aos-offset="-500"
          data-aos-once="true"
          aria-label="breadcrumbs"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors duration-200"
          >
            <Icon name="work" size={14} />
            {t("nav.home")}
          </Link>
          {renderCrumbs()}
        </nav>
      </div>
    </section>
  );
}
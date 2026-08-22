import React from "react";
import { Icon } from "components/common/Icon";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export function PageHero({ title, subtitle, tag, image, crumb, breadcrumb }) {
  const { t } = useTranslation();
  const src = typeof image === "object" && image?.src ? image.src : image;

  const renderCrumbs = () => {
    if (breadcrumb?.length) {
      return breadcrumb.map((item, i) => {
        const isLast = i === breadcrumb.length - 1;
        return (
          <React.Fragment key={i}>
            <span className="opacity-50 select-none" aria-hidden>/</span>
            {item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="text-white/90 hover:text-white transition-colors duration-200"
              >
                {item.label}
              </button>
            ) : (
              <span className={isLast ? "text-skylight font-bold" : "text-white/90"}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      });
    }

    return (
      <>
        <span className="opacity-50 select-none" aria-hidden>/</span>
        <span className="text-skylight font-bold">{crumb ?? title}</span>
      </>
    );
  };

  return (
    <section className="page-hero relative overflow-hidden text-white py-24 md:py-28 px-6 md:px-8">
      {src ? (
        <Image
          src={src}
          alt={title || tag || ""}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized={typeof src === "string" && src.startsWith("http") && !src.includes("cloudinary")}
        />
      ) : (
        <div className="absolute inset-0 bg-navy" />
      )}

      <div className="absolute inset-0 page-hero-overlay" aria-hidden />

      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
        {tag && (
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-skylight text-xs font-bold mb-5 ring-1 ring-skylight/40">
            {tag}
          </span>
        )}

        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>

        {subtitle && (
          <p className="max-w-2xl mx-auto text-white/90 leading-relaxed">{subtitle}</p>
        )}

        <nav
          className="crumb mt-8 inline-flex items-center gap-2 text-sm text-white/85 bg-white/10 px-4 py-2 rounded-full ring-1 ring-white/20"
          aria-label={t("a11y.breadcrumbs")}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-white hover:text-skylight transition-colors duration-200"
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

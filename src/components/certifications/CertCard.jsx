import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import "glightbox/dist/css/glightbox.min.css";

export function CertCard({
  delay,
  cert,
  image,
  badge,
  fields = ["number", "issue", "expiry", "body"],
}) {
  const { t } = useTranslation();

  const FIELD_LABELS = {
    number: t("certCard.fields.number"),
    issue: t("certCard.fields.issue"),
    expiry: t("certCard.fields.expiry"),
    body: t("certCard.fields.body"),
  };

  const fullImage = image || cert.image;
  const src = typeof fullImage === "object" && fullImage?.src ? fullImage.src : fullImage;

  return (
    <article data-aos="fade-up" data-aos-delay={delay} className="h-full">
      <a
        href={src || "#"}
        className="glightbox group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-white dark:bg-darksurface"
        data-gallery="cert-gallery"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-navy/40">
          {src ? (
            <Image
              src={src}
              alt={cert.name || t("certCard.viewCert")}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-3"
              unoptimized={typeof src === "string" && src.startsWith("http") && !src.includes("cloudinary")}
            />
          ) : null}
          {badge && (
            <span className="absolute top-3 end-3 z-[3] rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy">
              {badge}
            </span>
          )}
        </div>

        <div className="p-5 pb-16 text-start sm:pb-5">
          <h3 className="mb-1 text-lg font-bold leading-snug text-navy dark:text-white">
            {cert.name}
          </h3>
          {cert.subject && (
            <p className="text-sm text-slate-600 dark:text-slate-300">{cert.subject}</p>
          )}
          <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
            {fields.map(
              (f) =>
                cert[f] && (
                  <div key={f} className="rounded-lg border border-primary/10 bg-cream dark:bg-navy/30 p-2">
                    <dt className="mb-0.5 text-slate-500">{FIELD_LABELS[f]}</dt>
                    <dd className="break-words font-bold text-navy dark:text-white">{cert[f]}</dd>
                  </div>
                ),
            )}
          </dl>
          <span className="mt-4 inline-flex self-start text-sm font-bold text-primary">
            {t("certCard.viewCert")}
          </span>
        </div>
      </a>
    </article>
  );
}

export function CertGrid({ items, fields }) {
  useEffect(() => {
    if (!items?.length) return;
    let lb;
    let cancelled = false;
    (async () => {
      const { default: GLightbox } = await import("glightbox");
      if (cancelled) return;
      lb = GLightbox({
        selector: ".glightbox",
        touchNavigation: true,
        loop: false,
        zoomable: true,
        draggable: true,
        openEffect: "zoom",
        closeEffect: "zoom",
        descPosition: "bottom",
      });
    })();
    return () => {
      cancelled = true;
      lb?.destroy();
    };
  }, [items]);

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((cert, i) => (
        <CertCard
          key={cert.id ?? i}
          cert={cert}
          badge={cert.badge}
          fields={fields}
          delay={(i + 1) * 80}
        />
      ))}
    </div>
  );
}

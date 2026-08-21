import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "glightbox/dist/css/glightbox.min.css";
import { Eye } from "lucide-react";

export function CertCard({
  delay,
  cert,
  image,
  badge,
  fields = ["number", "issue", "expiry", "body"],
}) {
  const { t } = useTranslation();

  const FIELD_LABELS = {
    number: t("number"),
    issue: t("issue"),
    expiry: t("expiry"),
    body: t("body"),
  };

  const fullImage = image || cert.image;

  return (
    <div data-aos="fade-up" data-aos-delay={delay}>
      <a
        href={fullImage}
        className="glightbox group relative block overflow-hidden rounded-xl border border-primary/10 bg-white shadow-[0_3px_10px_rgba(15,17,71,0.06),0_1px_2px_rgba(15,17,71,0.04)] transition-all duration-400 [transition-timing-function:cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(15,17,71,0.18),0_6px_16px_rgba(43,37,133,0.14)]"
        data-gallery="cert-gallery"
      >
        <div className="relative h-100 w-full overflow-hidden bg-slate-100">
          <img
            src={fullImage}
            alt={cert.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />

          {badge && (
            <span className="absolute top-3 right-3 z-[3] rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy shadow-sm">
              {badge}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-black/70 to-transparent" />

          {/* Teaser — يظهر بدون hover */}
          <div className="absolute inset-x-0 bottom-0 z-[2] p-5 transition-opacity duration-300 group-hover:opacity-0">
            <h3 className="mb-1 text-[18px] font-black leading-[1.35] text-white">
              {cert.name}
            </h3>
            <div className="text-sm font-semibold leading-relaxed text-white/80">
              {cert.subject}
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 z-[3] hidden flex-col items-center justify-center bg-gradient-to-br from-navy/95 via-primary/95 to-sky/95 p-6 opacity-0 transition-opacity duration-300 ease-out pointer-events-none group-hover:opacity-100 md:flex">
            <div className="mb-3 text-[16px] font-black leading-[1.35] text-white text-center">
              {cert.name}
            </div>
            <dl className="grid grid-cols-2 gap-2 text-[11px] w-full">
              {fields.map(
                (f) =>
                  cert[f] && (
                    <div
                      key={f}
                      className="overflow-hidden rounded-[9px] border border-white/20 bg-white/10 p-2"
                    >
                      <dt className="mb-0.5 text-[9.5px] text-white/60">
                        {FIELD_LABELS[f]}
                      </dt>
                      <dd className="break-words text-[10.5px] font-extrabold leading-snug text-white">
                        {cert[f]}
                      </dd>
                    </div>
                  ),
              )}
            </dl>

            <span className="mx-auto inline-flex flex-row items-center justify-center gap-2 mt-4 px-5 py-2.5 rounded-full border border-white/25 bg-white/10 text-white text-[13px] font-bold tracking-wide backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-navy hover:border-white">
              <Eye size={15} />
              <span>{t("certCard.viewCert")}</span>
            </span>
          </div>
        </div>
      </a>
    </div>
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
    <div className="mt-8 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((cert, i) => (
        <CertCard
          key={cert.id ?? i}
          cert={cert}
          badge={cert.badge}
          fields={fields}
          delay={  (i+1) * 100}
        />
      ))}
    </div>
  );
}

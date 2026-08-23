import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "aos/dist/aos.css";
import "glightbox/dist/css/glightbox.min.css";
import { MapPin, Calendar, Clock, DollarSign, User } from "lucide-react";
import { PageHero } from "components/common/PageShell";
import heroProjects from "assets/hero-projects.jpg";
/* ─── Photo Gallery ──────────────────────────────────────────────── */
function PhotoGallery({ media, current, setCurrent, title }) {
  const { t } = useTranslation();
  const moveSlide = (dir) => {
    setCurrent((c) => (c - dir + media.length) % media.length);
  };

  if (!media.length) return null;

  const photoAlt = (i) => t("projectDetail.photo", { n: i + 1, title: title || "" });

  return (
    <div data-aos="fade-up">
      <div className="relative rounded-[20px] overflow-hidden bg-white dark:bg-darksurface border border-sky/10 dark:border-sky/15 shadow-soft aspect-[4/3]">
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${current * 100}%)` }}
        >
          {media.map((src, i) => (
            <a key={i} href={src} className="relative min-w-full h-full glightbox" data-gallery="project-gallery">
              <img src={src} className="w-full h-full object-cover" alt={photoAlt(i)} />
            </a>
          ))}
        </div>

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => moveSlide(1)}
              className="absolute top-1/2 -translate-y-1/2 end-4 w-11 h-11 rounded-full bg-white/90 dark:bg-darksurface/90 text-navy dark:text-white flex items-center justify-center z-20"
              aria-label={t("projectDetail.next")}
            >
              <span aria-hidden>›</span>
            </button>
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              className="absolute top-1/2 -translate-y-1/2 start-4 w-11 h-11 rounded-full bg-white/90 dark:bg-darksurface/90 text-navy dark:text-white flex items-center justify-center z-20"
              aria-label={t("projectDetail.prev")}
            >
              <span aria-hidden>‹</span>
            </button>
          </>
        )}

        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-20">
          {media.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={photoAlt(i)}
              className={`h-2.5 rounded-full bg-white/50 transition-all duration-300 ${i === current ? "w-7 bg-white" : "w-2.5"}`}
            />
          ))}
        </div>
      </div>

      {media.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-3">
          {media.map((src, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-full aspect-square rounded-[12px] overflow-hidden border-2 ${
                i === current
                  ? "border-primary opacity-100 shadow-md shadow-primary/20"
                  : "border-primary/20 opacity-90 hover:opacity-100"
              }`}
            >
              <img src={src} className="w-full h-full object-cover" alt={photoAlt(i)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Status Badge ───────────────────────────────────────────────── */
function StatusBadge({ status }) {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const raw = String(status ?? "").trim().toLowerCase();
  const isDone = ["completed", "done", "مكتمل", "منجز", "منجزة"].includes(raw);
  const label = isDone
    ? (lang === "ar" ? "مكتمل" : "Completed")
    : (lang === "ar" ? "قيد التنفيذ" : "Ongoing");

  return isDone ? (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #10b981 0%, #047857 100%)" }}>
      <span className="w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
      {label}
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" }}>
      <span className="w-2 h-2 rounded-full bg-amber-200 animate-pulse" />
      {label}
    </span>
  );
}

/* ─── Single Info Card ───────────────────────────────────────────── */
function InfoCard({ icon: Icon, label, value, ltr = false, full = false, delay = 0 }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className={`flex items-center gap-3 bg-white dark:bg-darksurface border border-sky/10 dark:border-sky/15 rounded-2xl px-4 py-3 shadow-sm ${full ? "col-span-2" : ""}`}
    >
      {/* Icon bubble */}
      <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
        <Icon size={16} className="text-primary" />
      </div>

      {/* Label + Value */}
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[#8fa8be] dark:text-slate-500 leading-none mb-1">
          {status}
        </p>
        {ltr ? (
          <b className="text-sm font-bold text-navy dark:text-white leading-snug block" dir="ltr">
            {value}
          </b>
        ) : (
          <p className="text-sm font-bold text-navy dark:text-white leading-snug truncate">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

/* ─── Project Info Panel ─────────────────────────────────────────── */
function ProjectInfo({ project, lang }) {
  const { t } = useTranslation();
  const tr = project.translations?.[lang] ?? project.translations?.ar ?? {};

  return (
    <div className="mt-4">
      {/* Colorful status badge */}
      <div className="mb-5" data-aos="fade-up">
        <StatusBadge status={tr.status} />
      </div>

      {/* Title */}
      <h1 className="section-title mb-2" data-aos="fade-up" data-aos-delay="100">
        {tr.title}
      </h1>

      <h2 className="text-sm font-bold text-primary mt-8 mb-3">{t("projectDetail.overview")}</h2>
      <div className="grid grid-cols-2 gap-3">
        {tr.location && (
          <InfoCard icon={MapPin} label={t("projectDetail.location")} value={tr.location} delay={150} />
        )}
        {tr.date && (
          <InfoCard icon={Calendar} label={t("projectDetail.date")} value={tr.date} delay={200} />
        )}
        {tr.duration && (
          <InfoCard icon={Clock} label={t("projectDetail.duration")} value={tr.duration} delay={250} />
        )}
        {project.value && (
          <InfoCard icon={DollarSign} label={t("projectDetail.value")} value={project.value} ltr delay={300} />
        )}
        {tr.client && (
          <InfoCard icon={User} label={t("projectDetail.client")} value={tr.client} full delay={350} />
        )}
      </div>

      {/* Description — at the bottom */}
      {tr.description && (
        <div
          className="mt-8 pt-7 border-t border-sky/10 dark:border-sky/15"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <h3 className="flex items-center gap-2 text-sm font-bold text-navy dark:text-white mb-4">
            <span className="w-1 h-[18px] rounded-full bg-primary inline-block" />
            {t("projectDetail.story")}
          </h3>
          <p className="whitespace-pre-wrap text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {tr.description}
          </p>
        </div>
      )}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────── */
export default function ProjectDetail({ project, onBack }) {
  const [current, setCurrent] = useState(0);
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";

  const media = project?.gallery?.length
    ? project.gallery
    : project?.image
      ? [project.image]
      : [];

  const tr = project?.translations?.[lang] ?? project?.translations?.ar ?? {};

  const mediaKey = media.join("|");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { default: AOS } = await import("aos");
      if (cancelled) return;
      AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 60 });
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { default: AOS } = await import("aos");
      if (!cancelled) AOS.refresh();
    })();
    return () => {
      cancelled = true;
    };
  }, [project]);

  useEffect(() => {
    if (!media.length) return;
    let lb;
    let cancelled = false;
    (async () => {
      const { default: GLightbox } = await import("glightbox");
      if (cancelled) return;
      lb = GLightbox({ selector: ".glightbox" });
    })();
    return () => {
      cancelled = true;
      lb?.destroy();
    };
  }, [mediaKey]);

  useEffect(() => {
    setCurrent(0);
  }, [project]);

  if (!project) return null;

  return (
    <div dir={dir} className="font-cairo bg-cream dark:bg-darkbg min-h-screen">
      <PageHero
        image={heroProjects}
        title={tr.title}
        subtitle={t("projectsPage.hero.subtitle")}
        tag={t("projectsPage.hero.title")}
        breadcrumb={[
          { label: t("projectsPage.hero.title"), onClick: onBack },
          { label: tr.title },
        ]}
      />

      <section>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+1rem)] self-start">
            <p className="text-sm font-bold text-primary mb-3">{t("projectDetail.gallery")}</p>
            <PhotoGallery media={media} current={current} setCurrent={setCurrent} title={tr.title} />
          </div>
          <article>
            <ProjectInfo project={project} lang={lang} />
          </article>
        </div>
      </section>
    </div>
  );
}
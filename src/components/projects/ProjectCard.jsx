import React from "react";
import { DollarSign, Clock, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRouter } from 'next/navigation';

const STATUS_LABELS = {
  completed: { ar: "مكتمل",       en: "Completed" },
  ongoing:   { ar: "قيد التنفيذ", en: "Ongoing"   },
};

export default function ProjectCard({ p, delay }) {
  const { t: translate, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const router = useRouter();

  const t = p.translations?.[lang] ?? p.translations?.ar ?? p.translations?.en ?? {};

  const statusVal   = p.translations?.ar?.status || p.translations?.en?.status || p.status || "";
  const statusLabel = STATUS_LABELS[statusVal]?.[lang] ?? statusVal;
  const statusClass = statusVal === "completed" ? "done" : "wip";

  return (
    <article
      className="proj-card h-100"
      data-aos="fade-up"
      data-aos-delay={delay}
      onClick={() => router.push(`/projects/${p.slug}`)}
      style={{ cursor: "pointer" }}
    >
      <div className="proj-img-wrap">
        <img src={p.image} alt={t.title ?? ""} loading="lazy" />
      </div>

      <div className="proj-base-veil" />

      <span className={`proj-status ${statusClass}`}>{statusLabel}</span>

      {/* Teaser — location + date */}
      <div className="proj-teaser">
        <h3>{t.title}</h3>
        <div className="teaser-meta">
          <span><i className="bi bi-geo-alt-fill" /> {t.location}</span>
          <span><i className="bi bi-calendar3" /> {t.date}</span>
        </div>
      </div>

      {/* Hover reveal */}
      <div className="proj-reveal">
        <div className="reveal-meta">
          <span><i className="bi bi-geo-alt-fill" /> {t.location}</span>
          <span><i className="bi bi-calendar3" /> {t.date}</span>
        </div>
        <h3>{t.title}</h3>
        <p
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 4,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {t.description}
        </p>
        <div className="reveal-info">
          <div className="cell" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <DollarSign size={13} className="cell-ico" />
            <b dir="ltr">{p.value}</b>
          </div>
          <div className="cell" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Clock size={13} className="cell-ico" />
            <b>{t.duration}</b>
          </div>
        </div>
        {t.client && (
          <div className="reveal-client">
            <b>{translate("projectCard.client")}:</b> {t.client}
          </div>
        )}
        <button
          className="inline-flex flex-row items-center justify-center gap-2 w-fit mt-3.5 px-5 py-2.5 rounded-full border border-white/25 bg-white/10 text-white text-[13px] font-bold tracking-wide backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-navy hover:border-white hover:-translate-y-0.5 hover:shadow-lg"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/projects/${p.slug}`);
          }}
        >
          <Eye size={15} />
          <span>{translate("projectCard.viewProject")}</span>
        </button>
      </div>
    </article>
  );
}
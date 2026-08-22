import React from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";

const STATUS_LABELS = {
  completed: { ar: "مكتمل", en: "Completed" },
  ongoing: { ar: "قيد التنفيذ", en: "Ongoing" },
};

export default function ProjectCard({ p }) {
  const { t: translate, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const tr = p.translations?.[lang] ?? p.translations?.ar ?? p.translations?.en ?? {};
  const statusVal = p.translations?.ar?.status || p.translations?.en?.status || p.status || "";
  const statusKey = ["completed", "done", "مكتمل", "منجز", "منجزة"].includes(String(statusVal).toLowerCase())
    ? "completed"
    : "ongoing";
  const statusLabel = STATUS_LABELS[statusKey]?.[lang] ?? statusVal;
  const statusClass = statusKey === "completed" ? "done" : "wip";
  const img = typeof p.image === "object" && p.image?.src ? p.image.src : p.image;

  return (
    <Link href={`/projects/${p.slug}`} className="proj-card">
      <div className="proj-img-wrap">
        {img ? (
          <Image
            src={img}
            alt={tr.title ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            unoptimized={typeof img === "string" && img.startsWith("http") && !img.includes("cloudinary")}
          />
        ) : (
          <div className="w-full h-full bg-navy" />
        )}
      </div>

      <div className="proj-base-veil" />
      <span className={`proj-status ${statusClass}`}>{statusLabel}</span>

      <div className="proj-teaser">
        <h3>{tr.title}</h3>
        <div className="teaser-meta">
          {tr.location && <span>{tr.location}</span>}
          {tr.date && <span>{tr.date}</span>}
        </div>
        <div className="teaser-meta mt-2">
          {p.value && <span dir="ltr">{p.value}</span>}
          {tr.duration && <span>{tr.duration}</span>}
        </div>
        {tr.client && (
          <p className="mt-2 text-sm text-white/90">
            {translate("projectCard.client")}: {tr.client}
          </p>
        )}
        <span className="mt-3 inline-flex text-sm font-bold text-skylight">
          {translate("projectCard.viewProject")}
        </span>
      </div>
    </Link>
  );
}

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./errorSection.css"
/* ─────────────────────────────────────────────
   أيقونات SVG
───────────────────────────────────────────── */
const ICONS = {
  network: (
    <>
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
      <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
      <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
      <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <circle cx="12" cy="20" r="1" fill="currentColor" />
    </>
  ),
  auth: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  server: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  empty: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </>
  ),
};

/* لون التمييز لكل نوع */
const ACCENT = {
  network: { ring: "border-primary/40",  icon: "text-primary",  bg: "bg-primary/10 dark:bg-primary/15"  },
  auth:    { ring: "border-amber-500/40", icon: "text-amber-500", bg: "bg-amber-500/10 dark:bg-amber-500/15" },
  server:  { ring: "border-navy/40",      icon: "text-navy dark:text-sky", bg: "bg-navy/10 dark:bg-sky/15" },
  empty:   { ring: "border-slate-400/40", icon: "text-slate-400", bg: "bg-slate-200/60 dark:bg-white/10"  },
};

const SpinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round"
       className="w-4 h-4 stroke-current animate-spin">
    <path d="M21 12a9 9 0 1 1-6.22-8.56" />
  </svg>
);

const RetryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round"
       className="w-4 h-4 stroke-current">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
  </svg>
);

/* ─────────────────────────────────────────────
   المكوّن الرئيسي
  ─────────────────────────────────────────────
  Props:
    variant      "network" | "auth" | "server" | "empty"
    title        نص مخصص للعنوان (اختياري)
    description  نص مخصص للوصف (اختياري)
    retryLabel   نص زر إعادة المحاولة (اختياري)
    skipLabel    نص زر التخطّي (اختياري)
    onRetry      callback إعادة المحاولة (اختياري)
    onSkip       callback التخطّي (اختياري)
    className    className إضافي (اختياري)
───────────────────────────────────────────── */
export default function SectionError({
  variant     = "network",
  title,
  description,
  retryLabel,
  skipLabel,
  onRetry,
  onSkip,
  className   = "",
}) {
  const { t } = useTranslation();
  const [retrying, setRetrying] = useState(false);

  const key    = ICONS[variant] ? variant : "network";
  const accent = ACCENT[key];
  const paths  = ICONS[key];

  async function handleRetry() {
    if (!onRetry) return;
    setRetrying(true);
    try   { await Promise.resolve(onRetry()); }
    finally { setRetrying(false); }
  }

  return (
    <div
      role="alert"
      aria-live="polite"
      className={[
        // هيكل
        "relative w-full overflow-hidden rounded-2xl p-10 md:p-14",
        "flex flex-col items-center justify-center text-center",
        // ألوان النهاري
        "bg-gradient-to-br from-primary/5 to-sky/5",
        "border border-dashed border-sky/25",
        // ألوان الليلي
        "dark:from-primary/8 dark:to-sky/8",
        "dark:border-sky/20 dark:bg-darksurface/60",
        className,
      ].join(" ")}
    >
      {/* نقاط الخلفية */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-60
          [background-image:radial-gradient(circle,rgba(0,119,182,.07)_1px,transparent_1px)]
          [background-size:24px_24px]
          dark:[background-image:radial-gradient(circle,rgba(0,180,216,.06)_1px,transparent_1px)]"
      />

      {/* ── أيقونة ── */}
      <div
        aria-hidden="true"
        className={[
          "relative z-10 mb-5 w-[68px] h-[68px] rounded-full",
          "flex items-center justify-center",
          "border",
          accent.ring,
          accent.bg,
          accent.icon,
          "animate-[zhaSecPop_.45s_cubic-bezier(.16,1,.3,1)_both]",
        ].join(" ")}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-7 h-7 stroke-current"
        >
          {paths}
        </svg>
      </div>

      {/* ── العنوان ── */}
      <p className="relative z-10 mb-2 text-[17px] font-extrabold
        text-navy dark:text-white
        animate-[zhaSecFadeUp_.45s_.08s_cubic-bezier(.16,1,.3,1)_both]">
        {title ?? t(`sectionError.variants.${key}.title`)}
      </p>

      {/* ── الوصف ── */}
      <p className="relative z-10 mb-7 max-w-sm text-sm leading-loose
        text-slate-500 dark:text-slate-400
        animate-[zhaSecFadeUp_.45s_.16s_cubic-bezier(.16,1,.3,1)_both]">
        {description ?? t(`sectionError.variants.${key}.desc`)}
      </p>

      {/* ── الأزرار ── */}
      <div className="relative z-10 flex flex-wrap justify-center gap-3
        animate-[zhaSecFadeUp_.45s_.24s_cubic-bezier(.16,1,.3,1)_both]">

        {onRetry && (
          <button
            disabled={retrying}
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl
              bg-gradient-to-l from-primary to-sky text-white text-sm font-bold
              shadow-[0_4px_16px_rgba(0,119,182,.28)]
              hover:-translate-y-0.5 hover:shadow-lg
              disabled:opacity-60 disabled:cursor-not-allowed
              transition-all duration-200"
          >
            {retrying ? <SpinIcon /> : <RetryIcon />}
            {retryLabel ?? t(`sectionError.variants.${key}.retryLabel`)}
          </button>
        )}

        {onSkip && (
          <button
            onClick={onSkip}
            className="inline-flex items-center px-5 py-2.5 rounded-xl
              border border-sky/25 dark:border-white/15
              text-slate-500 dark:text-slate-400 text-sm font-semibold
              hover:bg-primary/8 hover:text-primary
              dark:hover:bg-white/8 dark:hover:text-sky
              transition-all duration-200"
          >
            {skipLabel ?? t(`sectionError.variants.${key}.skipLabel`)}
          </button>
        )}
      </div>
    </div>
  );
}
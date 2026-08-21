import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

/* ─── Variant metadata (لون + أيقونة فقط، النص جاي من الترجمة) ──── */
const VARIANT_META = {
  net: {
    accent: ["#0077b6", "#00b4d8"],
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={48} height={48}>
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
        <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="20" r="1" fill="white" stroke="white" />
      </svg>
    ),
  },
  auth: {
    accent: ["#fb8500", "#ffb703"],
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={48} height={48}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  gone: {
    accent: ["#03045e", "#0077b6"],
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={48} height={48}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
  },
  srv: {
    accent: ["#00b4d8", "#0077b6"],
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={48} height={48}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
};

/* ─── keyframes فقط — كل باقي الـ styling بتايلوند ─────────── */
const KEYFRAMES = `
  @keyframes errBubble {
    0%   { transform: translateY(20px) scale(.4); opacity: 0; }
    12%  { opacity: .7; }
    88%  { opacity: .2; }
    100% { transform: translateY(-100px) scale(1); opacity: 0; }
  }
  @keyframes errRingPulse {
    0%   { transform: scale(.85); opacity: .7; }
    100% { transform: scale(1.35); opacity: 0; }
  }
  @keyframes errIconFloat {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes errDotBlink {
    0%, 100% { opacity: 1;  transform: scale(1);  }
    50%       { opacity: .4; transform: scale(.7); }
  }

  :root       { --err-page-bg: #ffffff; }
  .dark       { --err-page-bg: #070d1f; }

  .err-bubble {
    position: absolute; border-radius: 50%;
    animation: errBubble linear infinite;
  }
  .err-ring-before {
    animation: errRingPulse 2.6s ease-out infinite;
  }
  .err-icon-float {
    animation: errIconFloat 3.5s ease-in-out infinite;
  }
  .err-dot {
    animation: errDotBlink 2s ease infinite;
  }
`;

/* ══════════════════════════════════════════════════════════════
   Component
══════════════════════════════════════════════════════════════ */
export default function ZhaErrorPage({ variant = "gone" }) {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);

  const key = VARIANT_META[variant] ? variant : "gone";
  const meta = VARIANT_META[key];
  const dir = i18n.language?.startsWith("ar") ? "rtl" : "ltr";

  const v = {
    code: t(`errorPage.variants.${key}.code`),
    title: t(`errorPage.variants.${key}.title`),
    desc: t(`errorPage.variants.${key}.desc`),
    what: t(`errorPage.variants.${key}.what`),
    btnLabel: t(`errorPage.variants.${key}.btnLabel`),
    accent: meta.accent,
    Icon: meta.Icon,
  };

  const handleRetry = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2200);
  }, []);

  const topGradient = `linear-gradient(135deg, #03045e 0%, ${v.accent[0]} 55%, ${v.accent[1]} 100%)`;

  return (
    <>
      <style>{KEYFRAMES}</style>

      {/* ── Root ── */}
      <div
        dir={dir}
        className="
          font-cairo flex flex-col min-h-screen w-full
          bg-white dark:bg-darkbg
          text-[#0a1628] dark:text-slate-300
        "
      >

        {/* ══ Header Gradient ══ */}
        <div
          className="relative overflow-hidden text-center px-8 pt-[100px] pb-[88px]"
          style={{ background: topGradient, transition: "background .4s ease" }}
        >
          <span
            className="absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full pointer-events-none"
            style={{ background: "rgba(255,255,255,.05)" }}
          />
          <span
            className="absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full pointer-events-none"
            style={{ background: "rgba(255,255,255,.04)" }}
          />

          <span
            className="err-bubble border border-[rgba(144,224,239,.28)] bg-[rgba(144,224,239,.06)] w-[60px] h-[60px]"
            style={{ top: "18%", right: "8%", animationDuration: "9s" }}
          />
          <span
            className="err-bubble border border-[rgba(144,224,239,.2)] bg-[rgba(144,224,239,.04)] w-9 h-9"
            style={{ top: "50%", right: "30%", animationDuration: "12s", animationDelay: "2s" }}
          />
          <span
            className="err-bubble border border-[rgba(255,183,3,.2)] bg-[rgba(255,183,3,.04)] w-20 h-20"
            style={{ bottom: "20%", left: "10%", animationDuration: "15s", animationDelay: "4s" }}
          />

          <div className="relative inline-flex items-center justify-center w-[100px] h-[100px] mx-auto mb-6 z-[1]">
            <span
              className="err-ring-before absolute inset-[-10px] rounded-full border border-[rgba(251,133,0,.45)]"
              style={{ animationDelay: "0s" }}
            />
            <span
              className="err-ring-before absolute inset-[-24px] rounded-full border border-[rgba(251,133,0,.45)]"
              style={{ animationDelay: ".8s" }}
            />
            <div
              className="err-icon-float w-[100px] h-[100px] rounded-full flex items-center justify-center relative z-[1]"
              style={{
                background: `linear-gradient(135deg, ${v.accent[0]}, ${v.accent[1]})`,
                boxShadow: `0 12px 40px ${v.accent[0]}80`,
                transition: "background .4s, box-shadow .4s",
              }}
            >
              <v.Icon />
            </div>
          </div>

          <div className="flex justify-center mb-4 relative z-[1]">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-full px-[18px] py-[6px] text-white/90 text-xs font-bold tracking-widest uppercase">
              <span className="err-dot w-1.5 h-1.5 rounded-full bg-[#ffb703] inline-block" />
              {v.code}
            </span>
          </div>

          <h2 className="relative z-[1] text-[clamp(22px,4vw,28px)] font-black text-white leading-[1.25] mb-2.5">
            {v.title}
          </h2>
          <p className="relative z-[1] text-[15px] text-white/75 leading-[1.8] max-w-[500px] mx-auto">
            {v.desc}
          </p>

          <div className="absolute bottom-[-2px] left-0 right-0 z-[2]">
            <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full">
              <path d="M0 48 C360 14 720 38 1080 20 L1440 28 L1440 48 Z" fill="var(--err-page-bg)" />
              <path d="M0 48 C280 26 620 42 980 24 L1440 30 L1440 48 Z" fill="var(--err-page-bg)" opacity=".5" />
            </svg>
          </div>
        </div>

        {/* ══ Body ══ */}
        <div className="
          flex-1 flex flex-col items-center justify-center
          px-6 pt-12 pb-10
          bg-white dark:bg-darkbg
        ">
          <div className="w-full max-w-[580px]">

            {/* info box */}
            <div className="
              flex items-start gap-[14px] p-[18px_20px] mb-8
              rounded-[14px]
              bg-cream        dark:bg-darksurface
              border          border-[rgba(0,180,216,.2)] dark:border-[rgba(0,180,216,.15)]
              border-r-4      border-r-primary
            ">
              <div className="
                w-9 h-9 min-w-[36px] rounded-[10px]
                flex items-center justify-center
                bg-gradient-to-br from-primary to-sky
                shadow-[0_4px_12px_rgba(0,119,182,.25)]
              ">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <p className="text-[14px] text-[#486581] dark:text-slate-400 leading-[1.8] m-0">
                <strong className="text-navy dark:text-white font-bold">{t("errorPage.whatHappened")}</strong>
                <br />
                {v.what}
              </p>
            </div>

            {/* buttons */}
            <div className="flex gap-3">
              <a
                href="/"
                onClick={handleRetry}
                className="
                  flex-1 flex items-center justify-center gap-2
                  py-[15px] px-5 rounded-[14px]
                  bg-gradient-to-br from-primary to-sky
                  text-white font-cairo text-[15px] font-extrabold
                  shadow-[0_6px_20px_rgba(0,119,182,.3)]
                  border-none cursor-pointer
                  transition-all duration-200
                  hover:-translate-y-[2px] hover:shadow-[0_10px_28px_rgba(0,119,182,.4)]
                  no-underline
                "
              >
                {loading
                  ? <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : null
                }
                {v.btnLabel}
              </a>

              <a
                href="/"
                className="
                  flex items-center justify-center gap-2
                  px-6 py-[15px] rounded-[14px] whitespace-nowrap
                  bg-white          dark:bg-darksurface
                  text-primary      dark:text-skylight
                  font-cairo text-[15px] font-bold
                  border border-[rgba(0,180,216,.3)] dark:border-[rgba(0,180,216,.2)]
                  cursor-pointer
                  transition-all duration-200
                  hover:-translate-y-[2px]
                  hover:bg-cream    dark:hover:bg-[#1a2a4a]
                  hover:border-primary
                  no-underline
                "
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                {t("errorPage.home")}
              </a>
            </div>

            {/* divider */}
            <hr className="border-none border-t border-[rgba(0,180,216,.1)] dark:border-[rgba(0,180,216,.08)] my-7" />

            {/* footer */}
            <div className="flex items-center justify-center gap-2 text-[13px] text-[#829ab1] dark:text-slate-500">
              <span>{t("errorPage.needHelp")}</span>
              <a
                href="/contact"
                className="text-primary dark:text-skylight font-semibold no-underline hover:underline cursor-pointer transition-colors duration-200"
              >
                {t("errorPage.contactSupport")}
              </a>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
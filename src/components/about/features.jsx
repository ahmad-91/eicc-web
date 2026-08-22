import { useEffect } from "react";
import { Award, BadgeCheck, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
 
const FEATURE_META = {
  "01": { Icon: Award,      delay: 0 },
  "02": { Icon: BadgeCheck, delay: 150 },
  "03": { Icon: Clock,      delay: 250 },
};

// ─── المكوّن الرئيسي ─────────────────────────────────────────
export default function WhyUs() {
   const { t, i18n } = useTranslation();

  const features = Object.entries(
    t("features.list", { returnObjects: true })
  ).map(([num, item]) => ({
    num,
    ...item,
    ...FEATURE_META[num],
  }));
  const isRtl = i18n.language?.startsWith("ar");

  const aosDirection = isRtl ? "fade-left" : "fade-right";

  return (
    <section className="bg-white dark:bg-darkbg" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto">

        {/* ── الكروت ────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map(({ num, Icon, title, desc, delay }) => (
            <div
              key={num}
              data-aos={aosDirection}
              data-aos-delay={delay}
             >
           <div
               className="group relative rounded-[24px] px-5 sm:px-[30px] pt-2 sm:pt-[12px]
                         text-center overflow-hidden
                         transition-all duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)]
                         hover:-translate-y-2"
            >
              {/* رقم الكرت في الخلفية */}
              <span
                className="absolute top-[14px] start-5 text-5xl font-bold leading-none
                           select-none pointer-events-none text-primary/10"
              >
                {num}
              </span>

              {/* الأيقونة */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-[22px] flex items-center justify-center">
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/4 flex items-center justify-center
                              transition-all duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)]
                              group-hover:scale-[1.08]"
                  style={{
                    boxShadow:
                      "0 8px 30px rgba(25, 21, 82, 0.16)",
                  }}
                >
                  <Icon
                    size={34}
                    strokeWidth={1.8}
                    className="text-primary dark:text-sky"
                  />
                </div>
              </div>

              {/* العنوان */}
              <h3 className="relative z-[1] mb-[10px] text-lg font-bold text-navy dark:text-white">
                {title}
              </h3>

              <p className="relative z-[1] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {desc}
              </p>
            </div>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
}
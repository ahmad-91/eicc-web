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
    <section className="bg-white" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-8xl mx-auto">

        {/* ── الكروت ────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[440px] md:max-w-none mx-auto">
          {features.map(({ num, Icon, title, desc, delay }) => (
            <div
              key={num}
              data-aos={aosDirection}
              data-aos-delay={delay}
             >
           <div
               className="group relative rounded-[24px] px-[30px] pt-[12px]
                         text-center overflow-hidden
                         transition-all duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)]
                         hover:-translate-y-2"
            >
              {/* رقم الكرت في الخلفية */}
              <span
                className="absolute top-[14px] left-[20px] text-[52px] font-[900] leading-none
                           select-none pointer-events-none
                           transition-colors duration-[400ms]"
                style={{
                  color: "rgba(43,37,133,.06)",
                }}
              >
                {num}
              </span>

              {/* الأيقونة */}
              <div className="relative w-24 h-24 mx-auto mb-[22px] flex items-center justify-center">
                <div
                  className="w-24 h-24 rounded-full bg-primary/4 flex items-center justify-center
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
                    style={{ color: "#2b2585" }}
                  />
                </div>
              </div>

              {/* العنوان */}
              <h3
                className="relative text-[18px] font-[800] mb-[10px] z-[1]"
                style={{ color: "#0f1147" }}
              >
                {title}
              </h3>

              {/* الوصف */}
              <p className="relative text-[13.5px] leading-[1.85] z-[1]"
                 style={{ color: "#64748b" }}>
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
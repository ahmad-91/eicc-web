import { SectionHeading } from "../common/SectionHeading";
import { useTranslation } from "react-i18next";
import React from "react";
import {
  BsBuildingFill,
  BsHouseGearFill,
  BsFuelPumpFill,
  BsGearFill,
  BsHouseDoorFill,
  BsDoorClosedFill,
  BsShieldFill,
  BsWind,
  BsGridFill,
  BsSunFill,
  BsDropletFill,
  BsSnow2,
  BsCpuFill,
  BsLightningChargeFill,
  BsLightningFill,
  BsThermometerSun,
  BsArrowUpSquareFill,
  BsBrightnessHighFill,
  BsTreeFill,
} from "react-icons/bs";

export const serviceKeys = [
  {
    key: "civil",
    Icon: BsBuildingFill,
    bg: "bg-amber-500",
    hoverBg: "#fffbeb",
    iconBg: "#f59e0b",
    text: "#92400e",
  },
  {
    key: "industrial",
    Icon: BsHouseGearFill,
    bg: "bg-blue-600",
    hoverBg: "#eff6ff",
    iconBg: "#2563eb",
    text: "#1e3a8a",
  },
  {
    key: "fuel",
    Icon: BsFuelPumpFill,
    bg: "bg-orange-600",
    hoverBg: "#fff7ed",
    iconBg: "#ea580c",
    text: "#7c2d12",
  },
  {
    key: "mep",
    Icon: BsGearFill,
    bg: "bg-emerald-600",
    hoverBg: "#ecfdf5",
    iconBg: "#059669",
    text: "#064e3b",
  },
  {
    key: "fitout",
    Icon: BsHouseDoorFill,
    bg: "bg-sky-600",
    hoverBg: "#f0f9ff",
    iconBg: "#0284c7",
    text: "#0c4a6e",
  },
  {
    key: "carpentry",
    Icon: BsDoorClosedFill,
    bg: "bg-lime-600",
    hoverBg: "#f7fee7",
    iconBg: "#65a30d",
    text: "#365314",
  },
  {
    key: "cleanrooms",
    Icon: BsShieldFill,
    bg: "bg-teal-600",
    hoverBg: "#f0fdfa",
    iconBg: "#0d9488",
    text: "#134e4a",
  },
  {
    key: "ductwork",
    Icon: BsWind,
    bg: "bg-indigo-600",
    hoverBg: "#eef2ff",
    iconBg: "#4f46e5",
    text: "#1e1b4b",
  },
  {
    key: "metalwork",
    Icon: BsGridFill,
    bg: "bg-slate-600",
    hoverBg: "#f8fafc",
    iconBg: "#475569",
    text: "#0f172a",
  },
  {
    key: "shading",
    Icon: BsSunFill,
    bg: "bg-yellow-500",
    hoverBg: "#fefce8",
    iconBg: "#eab308",
    text: "#713f12",
  },
  {
    key: "water",
    Icon: BsDropletFill,
    bg: "bg-cyan-600",
    hoverBg: "#ecfeff",
    iconBg: "#0891b2",
    text: "#164e63",
  },
  {
    key: "cooling",
    Icon: BsSnow2,
    bg: "bg-blue-500",
    hoverBg: "#eff6ff",
    iconBg: "#3b82f6",
    text: "#1e3a8a",
  },
  {
    key: "bms",
    Icon: BsCpuFill,
    bg: "bg-violet-600",
    hoverBg: "#f5f3ff",
    iconBg: "#7c3aed",
    text: "#2e1065",
  },
  {
    key: "lowvoltage",
    Icon: BsLightningChargeFill,
    bg: "bg-purple-600",
    hoverBg: "#faf5ff",
    iconBg: "#9333ea",
    text: "#3b0764",
  },
  {
    key: "emergency",
    Icon: BsLightningFill,
    bg: "bg-red-600",
    hoverBg: "#fef2f2",
    iconBg: "#dc2626",
    text: "#7f1d1d",
  },
  {
    key: "hvac",
    Icon: BsThermometerSun,
    bg: "bg-rose-600",
    hoverBg: "#fff1f2",
    iconBg: "#e11d48",
    text: "#881337",
  },
  {
    key: "elevators",
    Icon: BsArrowUpSquareFill,
    bg: "bg-fuchsia-600",
    hoverBg: "#fdf4ff",
    iconBg: "#c026d3",
    text: "#4a044e",
  },
  {
    key: "solar",
    Icon: BsBrightnessHighFill,
    bg: "bg-orange-500",
    hoverBg: "#fff7ed",
    iconBg: "#f97316",
    text: "#7c2d12",
  },
  {
    key: "landscape",
    Icon: BsTreeFill,
    bg: "bg-green-600",
    hoverBg: "#f0fdf4",
    iconBg: "#16a34a",
    text: "#14532d",
  },
];
export function ServicesSection() {
  const { t } = useTranslation();
      /*    desc={t("servicesSection.desc")}*/

  return (
    <section className="bg-white  ">
      <div className="max-w-8xl mx-auto">
        <SectionHeading
          align="center"
          num={t("servicesSection.kicker")}
          title={
            <>
              {t("servicesSection.title")}{" "}
              <em>{t("servicesSection.titleEm")}</em>{" "}
              {t("servicesSection.titleSuffix")}
            </>
          }
          buttonLabel={t("servicesSection.buttonLabel")}
          buttonTo="/services"
        />

        <div className="mt-10 rounded-2xl overflow-hidden border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-[1px] gap-y-[1px] bg-slate-200">
            {serviceKeys.map((s, i) => (
              <div
                className="
                    relative overflow-hidden
                  bg-white
                   flex flex-col items-center text-center justify-center
                  min-h-[200px]
                 
                "
              >
                <div
                  data-aos="zoom-in"
                  data-aos-delay={(i % 5) * 100}
                  className=" w-full
                    relative overflow-hidden
                  
                   flex flex-col items-center text-center justify-center
                  min-h-[200px]
                 
                "
                >
                  <div
                    key={s.key}
                    style={
                      {
                        "--hover-bg": s.hoverBg,
                        "--icon-bg": s.iconBg,
                        "--accent-text": s.text,
                      } as React.CSSProperties
                    }
                    className="
                  group relative overflow-hidden
                  
                  p-3
                  flex flex-col items-center text-center justify-center
                  min-h-[200px]
                  transition-colors duration-300
                  hover:z-10
                  [&:hover]:bg-[var(--hover-bg)]
                "
                  >
                    {/* الحالة الافتراضية */}
                    <div
                      className="
                    flex flex-col items-center
                    transition-all duration-300
                    group-hover:opacity-0 group-hover:-translate-y-3
                  "
                    >
                      <div
                        className={`
                      w-16 h-16 rounded-full
                      flex items-center justify-center
                      mb-5 text-white
                      ring-4 ring-offset-2 ring-slate-100
                      shadow-md
                      ${s.bg}
                    `}
                      >
                        <s.Icon size={26} />
                      </div>
                      <h3 className="text-base font-bold text-slate-800">
                        {t(`servicesSection.items.${s.key}.title`)}
                      </h3>
                    </div>

                    {/* Hover overlay */}
                    <div
                      className="
                    absolute inset-0
                    flex flex-col items-center justify-center text-center
                    px-7
                    opacity-0 translate-y-3
                    transition-all duration-300
                    group-hover:opacity-100 group-hover:translate-y-0
                  "
                    >
                      {/* الأيقونة بلون الـ family + حلقة بيضاء */}
                      <div
                        style={{ backgroundColor: s.iconBg }}
                        className="
                      w-14 h-14 rounded-full
                      flex items-center justify-center
                      mb-3 text-white
                      ring-4 ring-white
                      shadow-lg
                    "
                      >
                        <s.Icon size={22} />
                      </div>
                      <h3
                        style={{ color: s.text }}
                        className="text-sm font-bold mb-2"
                      >
                        {t(`servicesSection.items.${s.key}.title`)}
                      </h3>
                      <p
                        style={{ color: s.text }}
                        className="text-sm leading-relaxed opacity-80"
                      >
                        {t(`servicesSection.items.${s.key}.desc`)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

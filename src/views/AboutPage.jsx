// src/pages/AboutPage.jsx

import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Icon } from "components/common/Icon";

import { VmvSection } from "components/about/VmvSection";

import heroAbout from "assets/hero-about.jpg";

import { PageHero } from "components/common/PageShell";
import { AboutPreviewSection } from "components/about/AboutPreviewSection";
import TeamSection from "components/about/teamSection";
import CallToAction from "components/common/cta";

import * as BsIcons from "react-icons/bs";

const AllIcons = {  ...BsIcons };

const STAFF_META = {
  engineers:           { count: 4,  icon: BsIcons.BsConeStriped,          color: "amber"   },
  cadDesigners:        { count: 2,  icon: BsIcons.BsPencilFill,           color: "blue"    },
  supervisors:         { count: 2,  icon: BsIcons.BsClipboardCheckFill,   color: "orange"  },
  leadMan:             { count: 2,  icon: BsIcons.BsPersonCheckFill,      color: "green"   },
  skilledMechanics:    { count: 10, icon: BsIcons.BsWrenchAdjustable,     color: "skyblue" },
  skilledElectricians: { count: 4,  icon: BsIcons.BsLightningChargeFill,  color: "olive"   },
  drivers:             { count: 2,  icon: BsIcons.BsTruck,                color: "teal"    },
};

const PARTNER_META = {
  skilled:     { count: 20, icon: BsIcons.BsPersonBadgeFill, color: "blue"   },
  semiSkilled: { count: 10, icon: BsIcons.BsPeopleFill,      color: "orange" },
};
const ICON_COLORS = {
  amber:     "bg-amber-500",
  blue:      "bg-blue-700",
  orange:    "bg-orange-600",
  green:     "bg-emerald-700",
  skyblue:   "bg-sky-500",
  olive:     "bg-lime-700",
  teal:      "bg-teal-400",
  darkgreen: "bg-emerald-800",
  red:       "bg-orange-700",
};

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`;
}
  
function StatIconCard({ icon: IconComp, label, count, color = "blue" }) {
  return (
    <div className="card-surface bg-white border border-slate-100 p-6 flex flex-col items-center text-center gap-3">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${ICON_COLORS[color] ?? ICON_COLORS.blue}`}
      >
        {IconComp && <IconComp size={24} className="text-white" />}
      </div>
      <div>
        <p className="font-extrabold text-navy text-base">{label}</p>
        {count !== undefined && (
          <p className="text-primary text-sm font-bold mt-1">{count}</p>
        )}
      </div>
    </div>
  );
}
function TeamMemberCard({ name, role, country, image }) {
  const [imgError, setImgError] = useState(false);
  const showFallback = !image || imgError;

  return (
    <div className="card-surface overflow-hidden">
      <div className="w-full aspect-square relative overflow-hidden">
        {showFallback ? (
          <div className="w-full h-full flex items-center justify-center bg-primary/10">
            <span className="text-3xl font-semibold text-primary">
              {getInitials(name)}
            </span>
          </div>
        ) : (
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="p-4">
        <p className="font-semibold text-navy text-[15px] mb-0.5">{name}</p>
        <p className="text-sm text-slate-600 mb-0.5">{role}</p>
        {country && (
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <Icon name="map-pin" size={13} />
            {country}
          </p>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   Tab button مساعد — يشترك فيه كلا التابين
══════════════════════════════════════════════════════ */
function TabButton({ active, onClick, iconName, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-t-lg border-b-2 transition-colors",
        active
          ? "border-primary text-primary bg-white"
          : "border-transparent text-slate-500 hover:text-primary hover:bg-white/60",
      ].join(" ")}
    >
      <Icon name={iconName} size={18} />
      {label}
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   AboutPage
══════════════════════════════════════════════════════ */
export default function AboutPage() {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("team");

  const staff = Object.entries(t("aboutPage.team.roles", { returnObjects: true })).map(
    ([key, role]) => ({ role, ...STAFF_META[key] })
  );
  const partnerManpower = Object.entries(
    t("aboutPage.partners.roles", { returnObjects: true })
  ).map(([key, role]) => ({ role, ...PARTNER_META[key] }));

  const designTeam = Object.values(
    t("aboutPage.designTeam.members", { returnObjects: true })
  );

  return (
    <>
      <main>
        <PageHero
          image={heroAbout}
          tag={t("aboutPage.hero.tag")}
          title={t("aboutPage.hero.title")}
          subtitle={t("aboutPage.hero.subtitle", { name: t("aboutPage.companyName") })}
        />

        <AboutPreviewSection />

        <VmvSection />
        <TeamSection />
        <CallToAction />
        {/* ── Tabs: فريق التنفيذ / الشركاء والعمالة ── 
        <section className="py-[88px] px-[5%] bg-pale/40">
          <div className="max-w-[1280px] mx-auto">

             <div className="flex gap-1 border-b border-slate-200 mb-8">
              <TabButton
                active={activeTab === "team"}
                onClick={() => setActiveTab("team")}
                iconName="users"
                label={t("aboutPage.team.title")}
              />
              <TabButton
                active={activeTab === "partners"}
                onClick={() => setActiveTab("partners")}
                iconName="handshake"
                label={t("aboutPage.partners.title")}
              />
            </div>

             {activeTab === "team" && (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                  {staff.map((s) => (
                    <StatIconCard
                      key={s.role}
                      label={s.role}
                      count={s.count}
                      icon={s.icon}
                      color={s.color}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "partners" && (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-4">
                  {partnerManpower.map((s) => (
                    <StatIconCard
                      key={s.role}
                      label={s.role}
                      count={s.count}
                      icon={s.icon}
                      color={s.color}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[640px] mt-4">
                  {t("aboutPage.partners.note")}
                </p>
              </div>
            )}

          </div>
        </section>
*/}
        {/* Design team */}
      </main>
    </>
  );
}
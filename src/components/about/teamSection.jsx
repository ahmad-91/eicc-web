// components/about/TeamSection.tsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Icon } from "components/common/Icon";
import AsyncWidget from "utils/AsyncWidget";
import * as BsIcons from "react-icons/bs";
import {
  fetchTeam,
  selectTeamGroups,
  selectTeamMembers,
  selectTeamStatus,
  selectTeamError,
} from "../../store/teamSlice";
import { Kicker, SectionHeading } from "components/common/SectionHeading";
import {
  GroupsContentSkeleton,
  MembersContentSkeleton,
} from "skelton/teamSectionSkelton";

/* ── خريطة الألوان الاحتياطية: تُستخدم فقط إذا كانت القيمة المُرسلة اسم مفتاح جاهز
   (amber, blue...) بدل كود لون حقيقي. هاي بتضل موجودة كـ fallback للتوافق مع بيانات قديمة ── */
const ICON_THEMES = {
  amber:     "#2b2585",
  blue:      "#2b2585",
  orange:    "#2b2585",
  green:     "#2b2585",
  skyblue:   "#2b2585",
  olive:     "#2b2585",
  teal:      "#2b2585",
  darkgreen: "#2b2585",
  red:       "#2b2585",
};

/* ── helpers ── */
function getInitials(name = "") {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`;
}

/**
 * بيحول أي قيمة لون (hex, rgb, hsl, اسم لون CSS) لثيم متكامل:
 * - خلفية فاتحة متدرجة (باستخدام color-mix مع الأبيض)
 * - نفس اللون الأصلي كلون للأيقونة
 * إذا انبعتت قيمة موجودة بالـ ICON_THEMES (مفتاح قديم زي "blue") بترجع للون المقابل تلقائياً.
 */
function resolveColorTheme(color) {
  const resolved = ICON_THEMES[color] ?? color ?? ICON_THEMES.blue;
  return {
    bgStyle: {
      backgroundColor: `color-mix(in srgb, ${resolved} 15%, white)`,
    },
    iconStyle: {
      color: resolved,
    },
  };
}

/* ── StatIconCard ── */
function StatIconCard({ icon, label, count, color }) {
  const IconComp = BsIcons[icon] || BsIcons.BsPersonFill;
  const { bgStyle, iconStyle } = resolveColorTheme(color);

  return (
    <div
      className="card-surface border border-slate-100 dark:border-white/10 p-4 sm:p-6 flex flex-col items-center gap-3 sm:gap-4"
      data-aos="zoom-in"
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 mb-2 shadow-sm"
        style={bgStyle}
      >
        <IconComp size={24} style={iconStyle} />
      </div>
      <div className="text-center w-full">
        <p className="font-bold text-navy dark:text-white text-base">{label}</p>
        {count !== undefined && (
          <p className="text-primary text-sm font-bold mt-1" dir="ltr">
            <span>+</span>
            {count}
          </p>
        )}
      </div>
    </div>
  );
}
function StatIconCard2({ icon, label, count, color }) {
  const IconComp = BsIcons[icon] || BsIcons.BsPersonFill;
  const { bgStyle, iconStyle } = resolveColorTheme(color);

  return (
    <div
      className="card-surface border border-slate-100 dark:border-white/10 p-4 sm:p-6 flex flex-col items-center gap-3 sm:gap-4"
      data-aos="zoom-in"
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 mb-2 shadow-sm mx-auto"
        style={bgStyle}
      >
        <IconComp size={24} style={iconStyle} />
      </div>
      <div className="text-center w-full">
        <p className="font-bold text-navy dark:text-white text-base">{label}</p>
        {count !== undefined && (
          <p className="text-primary text-sm font-bold mt-1" dir="ltr">
            <span>+</span>
            {count}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── TeamMemberCard ── */
function TeamMemberCard({ name, role, country, image }) {
  const [imgError, setImgError] = useState(false);
  const showFallback = !image || imgError;

  return (
    <div className="card-surface overflow-hidden group"
    data-aos="zoom-in">
      <div className="w-full aspect-[4/5] relative overflow-hidden bg-slate-100">
        {showFallback ? (
          <div className="w-full h-full flex items-center justify-center bg-primary/10">
            <span className="text-4xl font-semibold text-primary">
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

      <div className="p-3 sm:p-4 text-center">
        <p className="font-bold text-navy dark:text-white text-sm sm:text-base mb-1">{name}</p>
        <p className="text-sm text-primary font-semibold mb-2">{role}</p>
        {country && (
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
            <Icon name="pin" size={13} />
            {country}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── TabButton ── */
function TabButton({ active, onClick, iconName, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex items-center gap-2 px-4 sm:px-6 py-3 text-sm font-bold rounded-t-lg border-b-2 transition-colors shrink-0",
        active
          ? "border-primary text-primary bg-white dark:bg-darksurface dark:text-sky"
          : "border-transparent text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-sky hover:bg-white/60 dark:hover:bg-white/5",
      ].join(" ")}
    >
      <Icon name={iconName} size={18} />
      {label}
    </button>
  );
}

/* ══════════════════════════════
   TeamSection — الكومبوننت الرئيسي
══════════════════════════════ */
export default function TeamSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const locale = i18n.language?.startsWith("ar") ? "ar" : "en";

  const groups  = useSelector(selectTeamGroups);
  const members = useSelector(selectTeamMembers);
  const status  = useSelector(selectTeamStatus);
  const error   = useSelector(selectTeamError);

  useEffect(() => { dispatch(fetchTeam()); }, [dispatch]);

  const [activeTab, setActiveTab] = useState(null);

  const visibleGroups = groups.filter((g) => g.items && g.items.length > 0);

  useEffect(() => {
    if (visibleGroups.length > 0 && !activeTab) {
      setActiveTab(visibleGroups[0].key);
    }
  }, [visibleGroups]);

  const currentGroup = visibleGroups.find((g) => g.key === activeTab) ?? null;

  return (
    <>
      <section className="bg-pale/40 dark:bg-darkbg">
        <div className="max-w-7xl mx-auto">

          <SectionHeading
             title={<> <em>{t("aboutPage.teamSection.titleEm")}</em>{" "}
             {t("aboutPage.teamSection.title")}</>}
          align="center"/>

          <AsyncWidget
            status={status}
            error={error}
            skeleton={<GroupsContentSkeleton />}
          >
            {visibleGroups.length > 0 && (
              <>
                <div className="tabs-scroll border-b border-slate-200 dark:border-white/10 mb-8">
                  {visibleGroups.map((group) => (
                    <TabButton
                      key={group.key}
                      active={activeTab === group.key}
                      onClick={() => setActiveTab(group.key)}
                      iconName={group.key === "staff" ? "users" : "handshake"}
                      label={group.translations[locale]?.title ?? group.key}
                    />
                  ))}
                </div>

                {currentGroup && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                    {currentGroup.items.map((item) => (
                      <StatIconCard
                        key={item.id}
                        label={item.translations[locale]?.title ?? ""}
                        count={item.count}
                        icon={item.icon}
                        color={item.color}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </AsyncWidget>

        </div>
      </section>

      {(status === "idle" || status === "loading" || members.length > 0) && (
        <section className=" ">
          <div className="max-w-7xl mx-auto">

            <SectionHeading
               title={<em> {t("aboutPage.teamSection.membersTitle")}</em>}
            align="center"/>

            <AsyncWidget
              status={status}
              error={error}
              skeleton={<MembersContentSkeleton />}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {members.map((member) => {
                  const tr = member.translations[locale];
                  return (
                    <TeamMemberCard
                      key={member.id}
                      name={tr?.name ?? ""}
                      role={tr?.role ?? ""}
                      country={tr?.country ?? ""}
                      image={member.photo}
                    />
                  );
                })}
              </div>
            </AsyncWidget>

          </div>
        </section>
      )}
    </>
  );
}
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import {
  fetchContact,
  selectContact,
  selectContactError,
  selectContactStatus,
} from "../../store/contactSlice";
import {
  fetchAbout,
  selectAbout,
  selectAboutError,
  selectAboutStatus,
} from "../../store/aboutSlice"; // ← عدّل أسماء الـ selectors/actions حسب slice الحقيقي عندك
import {
  BiSolidPhone,
  BiSolidEnvelope,
  BiSolidMap,
  BiLogoFacebook,
  BiLogoInstagram,
  BiLogoWhatsapp,
} from "react-icons/bi";
import {
  BsLinkedin, BsTwitterX, BsTiktok, BsSnapchat, BsTelegram, BsYoutube, BsGlobe2,
} from "react-icons/bs";
import Logo, { LogoHeader } from "./logo";
import { useScrollTo } from "utils/useScrollTo";

// المنصات بالكلاسات (بدل الألوان الـ inline) — الكلاسات لازم تكون معرّفة بالـ CSS
const SOCIAL_META = {
  facebook:  { Icon: BiLogoFacebook,  cls: "social-fb" },
  instagram: { Icon: BiLogoInstagram, cls: "social-ig" },
  whatsapp:  { Icon: BiLogoWhatsapp,  cls: "social-wa" },
  linkedin:  { Icon: BsLinkedin,      cls: "social-li" },
  twitter:   { Icon: BsTwitterX,      cls: "social-x" },
  tiktok:    { Icon: BsTiktok,        cls: "social-tiktok" },
  snapchat:  { Icon: BsSnapchat,      cls: "social-snap" },
  telegram:  { Icon: BsTelegram,      cls: "social-tg" },
  youtube:   { Icon: BsYoutube,       cls: "social-yt" },
};

// ترتيب ظهور الأيقونات بالفوتر — عدّل الترتيب هون إذا حبيت
const SOCIAL_ORDER = [
  "facebook", "instagram", "whatsapp", "linkedin",
  "twitter", "tiktok", "snapchat", "telegram", "youtube",
];

/* ─── هلبرز السكيلتون ─── */

function SkLine({ w = "100%", h = "14px", rounded = "8px", className = "" }) {
  return (
    <span
      className={`sk block ${className}`}
      style={{ width: w, height: h, borderRadius: rounded }}
    />
  );
}

function SkBlock({ w = "100%", h = "100%", rounded = "16px", className = "" }) {
  return (
    <span
      className={`sk block ${className}`}
      style={{ width: w, height: h, borderRadius: rounded }}
    />
  );
}

function ErrorBlock({ message }) {
  return (
    <div className="flex items-center gap-2 text-red-400 text-xs py-1">
      <span>⚠</span>
      <span>{message || "خطأ في تحميل البيانات"}</span>
    </div>
  );
}

export default function Footer() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const contact = useSelector(selectContact);
  const contactStatus = useSelector(selectContactStatus);
  const contactError = useSelector(selectContactError);

  const about = useSelector(selectAbout);
  const aboutStatus = useSelector(selectAboutStatus);
  const aboutError = useSelector(selectAboutError);

  const contactLoading = contactStatus === "idle" || contactStatus === "loading";
  const aboutLoading = aboutStatus === "idle" || aboutStatus === "loading";

  useEffect(() => {
    dispatch(fetchContact());
    dispatch(fetchAbout());
  }, [dispatch]);

  const lang = i18n.language?.startsWith("en") ? "en" : "ar";
  const tr = contact?.translations?.[lang] ?? {};

  const navigate = useNavigate();
  const scrollTo = useScrollTo();

  const NAV_LINKS = [
    { sectionId: "/", icon: "fa-house", label: t("footer.nav.home") },
    { sectionId: "/about", icon: "fa-building", label: t("footer.nav.about") },
    { sectionId: "/services", icon: "fa-gears", label: t("footer.nav.services") },
    { sectionId: "/projects", icon: "fa-star", label: t("footer.nav.projects") },
    {
      sectionId: "/certifications",
      icon: "fa-diagram-project",
      label: t("footer.nav.certifications"),
    },
  ];

  const COMPANY_INFO = [
    { label: t("footer.companyInfo.cr"), value: about?.commercialRegister },
    { label: t("footer.companyInfo.taxNumber"), value: about?.taxNumber },
    { label: t("footer.companyInfo.chamber"), value: about?.riyadhMembership },
    { label: t("footer.companyInfo.iso"), value: about?.isoCertificate },
  ];

  const activeSocialKeys = SOCIAL_ORDER.filter((key) => contact?.social?.[key]);

  return (
    <footer className="border-t bg-navy dark:bg-darkbg text-white px-[5%] pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:2fr_1fr_0.6fr_1.2fr] gap-10 lg:gap-12 mb-12">

        {/* ── التعريف ── */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex flex-col items-start gap-0 mb-4 mt-0">
            <img
              src="/logo22.png"
              alt=""
              className="w-auto h-16 h-auto object-contain"
            />
            <span className="text-sm font-bold text-white">
              {t("footer.companyName")}
            </span>
          </div>
          <p className="text-sm text-white/55 leading-loose mb-6">
            {t("footer.description")}
          </p>
          <div className="flex gap-2.5 flex-wrap">
            {contactError ? (
              <ErrorBlock message="تعذّر تحميل روابط التواصل الاجتماعي" />
            ) : contactLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <SkBlock key={`ph-${i}`} w="42px" h="42px" rounded="10px" className="!bg-white/10" />
              ))
            ) : (
              activeSocialKeys.map((key) => {
                const { Icon, cls } = SOCIAL_META[key] || { Icon: BsGlobe2, cls: "" };
                return (
                  <a
                    key={key}
                    href={contact.social[key]}
                    target="_blank"
                    rel="noreferrer"
                    className={`social-icon-link ${cls} w-[42px] h-[42px] rounded-[10px] bg-white/10 flex items-center justify-center cursor-pointer transition-all duration-300 hover:-translate-y-1`}
                  >
                    <Icon size={22} />
                  </a>
                );
              })
            )}
          </div>
        </div>

        {/* ── معلومات الشركة (بدل الخدمات) ── */}
        <div>
          <h4 className="font-bold mb-5">{t("footer.companyInfoTitle")}</h4>
          {aboutError ? (
            <ErrorBlock message="تعذّر تحميل معلومات الشركة" />
          ) : aboutLoading ? (
            <ul className="flex flex-col gap-4 mt-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i}>
                  <SkLine w={i % 2 ? "65%" : "85%"} h="11px" className="!bg-white/10" />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-2.5 text-sm text-white/55">
              {COMPANY_INFO.map((item) => (
                <li key={item.label}>
                  {item.label}: <span dir="ltr">{item.value}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── روابط سريعة ── */}
        <div>
          <h4 className="font-bold mb-5">{t("footer.quickLinksTitle")}</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/55">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <Link
                  className="hover:text-sky cursor-pointer transition-colors"
                  to={link.sectionId}
                  onClick={() => scrollTo(link.sectionId)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── تواصل معنا ── */}
        <div>
          <h4 className="font-bold mb-5">{t("footer.contactTitle")}</h4>
          {contactError ? (
            <ErrorBlock message="تعذّر تحميل بيانات التواصل" />
          ) : contactLoading ? (
            <ul className="flex flex-col gap-4 mt-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <li key={i} className="flex items-start gap-3">
                  <SkBlock w="28px" h="28px" rounded="7px" className="shrink-0 !bg-white/10" />
                  <span className="flex-1 pt-1">
                    <SkLine w="80%" h="10px" className="!bg-white/10" />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-4 text-sm text-white/70">
              {(contact?.phone1 || contact?.phone2) && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[7px] bg-white/10 flex items-center justify-center shrink-0">
                    <BiSolidPhone size={16} className="text-skylight" />
                  </span>
                  <div className="leading-snug flex flex-col gap-1" dir="ltr">
                    {contact?.phone1 && (
                     <a 
                        href={`https://wa.me/${contact.phone1}`}
                        className="hover:text-sky transition-colors"
                      >
                        {contact.phone1}
                      </a>
                    )}
                    {contact?.phone2 && (
                      <a
                        href={`https://wa.me/${contact.phone2}`}
                        className="hover:text-sky transition-colors"
                      >
                        {contact.phone2}
                      </a>
                    )}
                  </div>
                </li>
              )}
              {(contact?.email1 || contact?.email2) && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[7px] bg-white/10 flex items-center justify-center shrink-0">
                    <BiSolidEnvelope size={16} className="text-skylight" />
                  </span>
                  <div className="leading-snug flex flex-col gap-1" dir="rtl">
                    {contact?.email1 && (
                      <a
                        href={`mailto:${contact.email1}`}
                        className="hover:text-sky transition-colors"
                      >
                        {contact.email1}
                      </a>
                    )}
                    {contact?.email2 && (
                      <a
                        href={`mailto:${contact.email2}`}
                        className="hover:text-sky transition-colors"
                      >
                        {contact.email2}
                      </a>
                    )}
                  </div>
                </li>
              )}
              {(tr.address1 || tr.address2) && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[7px] bg-white/10 flex items-center justify-center shrink-0">
                    <BiSolidMap size={16} className="text-skylight" />
                  </span>
                  <div className="leading-snug flex flex-col gap-1">
                    {tr.address1 && <span>{tr.address1}</span>}
                    {tr.address2 && <span>{tr.address2}</span>}
                  </div>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
        <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
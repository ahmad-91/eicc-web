import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import {
  fetchContact,
  selectContact,
  selectContactError,
  selectContactLoading,
} from "../../store/contactSlice";
import {
  fetchAbout,
  selectAbout,
} from "../../store/aboutSlice"; // ← عدّل اسم الـ selector حسب slice الحقيقي عندك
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
import AsyncWidget from "utils/AsyncWidget"; // ← عدّل المسار
import Logo, { LogoHeader } from "./logo";
import { FooterSkeleton } from "skelton/zhaakelton";
import { useScrollTo } from "utils/useScrollTo";

// نفس ألوان المنصات المعرّفة بـ SOCIAL_PLATFORMS بالإيديتور
const SOCIAL_META = {
  facebook:  { Icon: BiLogoFacebook,  color: "#1877F2" },
  instagram: { Icon: BiLogoInstagram, color: "#E4405F" },
  whatsapp:  { Icon: BiLogoWhatsapp,  color: "#25D366" },
  linkedin:  { Icon: BsLinkedin,      color: "#0A66C2" },
  twitter:   { Icon: BsTwitterX,      color: "#000000" },
  tiktok:    { Icon: BsTiktok,        color: "#000000" },
  snapchat:  { Icon: BsSnapchat,      color: "#FFFC00" },
  telegram:  { Icon: BsTelegram,      color: "#26A5E4" },
  youtube:   { Icon: BsYoutube,       color: "#FF0000" },
};

// ترتيب ظهور الأيقونات بالفوتر — عدّل الترتيب هون إذا حبيت
const SOCIAL_ORDER = [
  "facebook", "instagram", "whatsapp", "linkedin",
  "twitter", "tiktok", "snapchat", "telegram", "youtube",
];

export default function Footer() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const contact = useSelector(selectContact);
  const contactLoading = useSelector(selectContactLoading);
  const contactError = useSelector(selectContactError);

  const about = useSelector(selectAbout);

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
const COMPANY_INFO2 = [
  { label: "سجل تجاري", value: "1009188241" },
  { label: "الرقم الضريبي", value: "312831418100003" },
  { label: "غرفة الرياض", value: "1094788" },
  { label: "ISO", value: "9001 / 14001 / 45001" },
];

  const activeSocialKeys = SOCIAL_ORDER.filter((key) => contact?.social?.[key]);

  return (
    <AsyncWidget
      loading={contactLoading}
      error={contactError}
      skeleton={<FooterSkeleton />}
    >
      <footer className="border-t bg-navy dark:bg-darkbg text-white px-[5%] pt-16 pb-8">
        <div className=" max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:2fr_1fr_0.6fr_1.2fr] gap-10 lg:gap-12 mb-12">
          {/* التعريف */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col items-start gap-0 mb-4 mt-0 mb-0">
              <img
                src="/logo22.png"
                alt=""
                className="w-auto h-16 h-auto object-contain"
              />
              <span className="text-sm font-bold text-white">
                {t("footer.companyName")}
              </span>
            </div>
            <p className="text-sm text-white/55 leading-loose mb-6  ">
              {t("footer.description")}
            </p>
            <div className="flex gap-2.5 flex-wrap">
              {activeSocialKeys.map((key) => {
                const { Icon, color } = SOCIAL_META[key] || { Icon: BsGlobe2, color: "#888" };
                return (
                   <a
                    key={key}
                    href={contact.social[key]}
                    target="_blank"
                    rel="noreferrer"
                    className="social-icon-link w-[42px] h-[42px] rounded-[10px] bg-white/10 flex items-center justify-center cursor-pointer transition-all duration-300 hover:-translate-y-1"
                    style={{ "--brand-color": color }}
                  >
                    <Icon size={22} />
                  </a>
                );
              })}
            </div>
          </div>

           {/* معلومات الشركة */}
          <div>
            <h4 className="font-bold mb-5">{t("footer.companyInfoTitle")}</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/55">
              {COMPANY_INFO.map((item) => (
                <li key={item.label}>
                  {item.label}: <span dir="ltr">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-bold mb-5">{t("footer.quickLinksTitle")}</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/55">
              {NAV_LINKS.map((link) => (
                <li key={link.sectionId}>
                   <a
                    className="hover:text-sky cursor-pointer transition-colors"
                    href={link.sectionId}
                    onClick={() => scrollTo(link.sectionId)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* تواصل معنا */}
          <div>
            <h4 className="font-bold mb-5">{t("footer.contactTitle")}</h4>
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
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
          <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
        </div>
      </footer>{" "}
    </AsyncWidget>
  );
}
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Send,
  Music2,
  MessageCircle,
  Globe,
} from "lucide-react";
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
} from "../../store/aboutSlice";
import { SkBlock, SkLine } from "skelton/zhaakelton";

const SOCIAL_META = {
  facebook:  { Icon: Facebook,  cls: "social-fb" },
  instagram: { Icon: Instagram, cls: "social-ig" },
  whatsapp:  { Icon: MessageCircle, cls: "social-wa" },
  linkedin:  { Icon: Linkedin,      cls: "social-li" },
  twitter:   { Icon: Twitter,       cls: "social-x" },
  tiktok:    { Icon: Music2,        cls: "social-tiktok" },
  snapchat:  { Icon: Send,          cls: "social-snap" },
  telegram:  { Icon: Send,          cls: "social-tg" },
  youtube:   { Icon: Youtube,       cls: "social-yt" },
};

// ترتيب ظهور الأيقونات بالفوتر — عدّل الترتيب هون إذا حبيت
const SOCIAL_ORDER = [
  "facebook", "instagram", "whatsapp", "linkedin",
  "twitter", "tiktok", "snapchat", "telegram", "youtube",
];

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
    <footer className="border-t bg-navy dark:bg-darkbg text-white px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:2fr_1fr_0.6fr_1.2fr] gap-10 lg:gap-12 mb-12">

        {/* ── التعريف ── */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex flex-col items-start gap-0 mb-4 mt-0">
            <Image
              src="/logo22.png"
              alt={t("logo.alt")}
              width={160}
              height={48}
              className="w-auto h-12 object-contain"
            />
            <span className="text-sm font-bold text-white">
              {t("footer.companyName")}
            </span>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-6">
            {t("footer.description")}
          </p>
          <div className="flex gap-2.5 flex-wrap">
            {contactError ? (
              <ErrorBlock message={t("footer.errors.social")} />
            ) : contactLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <SkBlock key={`ph-${i}`} w="42px" h="42px" rounded="10px" className="!bg-white/10" />
              ))
            ) : (
              activeSocialKeys.map((key) => {
                const { Icon, cls } = SOCIAL_META[key] || { Icon: Globe, cls: "" };
                return (
                  <a
                    key={key}
                    href={contact.social[key]}
                    target="_blank"
                    rel="noreferrer"
                    className={`social-icon-link ${cls} w-[42px] h-[42px] rounded-[10px] bg-white/10 flex items-center justify-center cursor-pointer transition-colors duration-200`}
                    aria-label={t(`a11y.social.${key}`, { defaultValue: key })}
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
            <ErrorBlock message={t("footer.errors.company")} />
          ) : aboutLoading ? (
            <ul className="flex flex-col gap-4 mt-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i}>
                  <SkLine w={i % 2 ? "65%" : "85%"} h="11px" className="!bg-white/10" />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-2.5 text-sm text-white/80">
              {COMPANY_INFO.map((item) => (
                <li key={item.label} className="min-w-0">
                  {item.label}: <span dir="ltr" className="break-all">{item.value}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── روابط سريعة ── */}
        <div>
          <h4 className="font-bold mb-5">{t("footer.quickLinksTitle")}</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/80">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <Link
                  className="hover:text-sky cursor-pointer transition-colors"
                  href={link.sectionId}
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
            <ErrorBlock message={t("footer.errors.contact")} />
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
            <ul className="flex flex-col gap-4 text-sm text-white/85">
              {(contact?.phone1 || contact?.phone2) && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[7px] bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-skylight" />
                  </span>
                  <div className="leading-snug flex flex-col gap-1 min-w-0 break-all" dir="ltr">
                    {contact?.phone1 && (
                     <a
                        href={`https://wa.me/${String(contact.phone1).replace(/\D/g, "")}`}
                        className="hover:text-sky transition-colors"
                      >
                        {contact.phone1}
                      </a>
                    )}
                    {contact?.phone2 && (
                      <a
                        href={`https://wa.me/${String(contact.phone2).replace(/\D/g, "")}`}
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
                    <Mail size={16} className="text-skylight" />
                  </span>
                  <div className="leading-snug flex flex-col gap-1 min-w-0 break-all" dir="ltr">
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
                    <a
                      href={`https://${t("company.website")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-sky transition-colors"
                    >
                      {t("company.website")}
                    </a>
                  </div>
                </li>
              )}
              {(tr.address1 || tr.address2) && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[7px] bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-skylight" />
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

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-white/75">
        <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter, usePathname } from 'next/navigation';
import { useTheme } from "context/ThemeContext";
import { LogoHeader } from "./logo";

const NAV_LINKS = [
  ["/", "fa-house", "home"],
  ["/about", "fa-building", "about"],
  ["/services", "fa-gears", "services"],
  ["/projects", "fa-star", "projects"],
  ["/certifications", "fa-diagram-project", "certifications"],
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  const { dark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toggleLang = () => {
    const newLang = i18n.language?.startsWith("ar") ? "en" : "ar";
    i18n.changeLanguage(newLang);
  };

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 inset-x-0 z-[1000] h-[76px] flex items-center justify-between
          px-[5%] backdrop-blur-md bg-white/85 dark:bg-darksurface/90
          border-b border-primary/10 dark:border-white/10
          transition-all ${scrolled ? "shadow-soft" : ""}`}
      >
        {/* Logo */}
        <button
          className="flex items-center gap-3 cursor-pointer shrink-0"
          onClick={() => router.push("/")}
        >
          <LogoHeader />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(([path, , key]) => (
            <button
              key={path}
              className={`nav-link ${isActive(path) ? "active" : ""}`}
              onClick={() => router.push(path)}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            title={i18n.language?.startsWith("ar") ? "English" : "العربية"}
            className="w-10 h-10 rounded-lg flex items-center justify-center
              text-slate-500 dark:text-slate-300 font-bold text-xs
              hover:bg-primary/10 hover:text-primary
              dark:hover:bg-white/10 dark:hover:text-sky transition-colors"
          >
            {i18n.language?.startsWith("ar") ? "EN" : "ع"}
          </button>

          <button
            onClick={toggleTheme}
            title="تبديل الثيم"
            className="w-10 h-10 rounded-lg flex items-center justify-center
              text-slate-500 dark:text-slate-300
              hover:bg-primary/10 hover:text-primary
              dark:hover:bg-white/10 dark:hover:text-sky transition-colors"
          >
            <i className={`fa-solid ${dark ? "fa-sun" : "fa-moon"} text-sm`} />
          </button>

          {/* Contact — desktop */}
          <button
            className="hidden md:inline-flex px-6 py-2.5 rounded-lg
              bg-gradient-to-l from-primary to-sky text-white text-sm font-bold
              shadow-md hover:-translate-y-0.5 transition-all"
            onClick={() => router.push("/contact")}
          >
            {t("nav.contact")}
          </button>

          {/* Hamburger — mobile */}
          <button
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            className="md:hidden relative flex flex-col justify-center items-center gap-1.5
              w-10 h-10 rounded-lg hover:bg-primary/10 dark:hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span
              className={`block w-6 h-[2px] bg-navy dark:bg-white rounded
                transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] bg-navy dark:bg-white rounded
                transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${mobileOpen ? "opacity-0 scale-x-0" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] bg-navy dark:bg-white rounded
                transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-[76px] inset-x-0 z-[999]
          bg-white/95 dark:bg-darksurface/95 backdrop-blur-lg
          border-b border-primary/10 dark:border-white/10 shadow-lg
          transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]
          px-[5%] py-5
          ${mobileOpen ? "translate-y-0" : "-translate-y-[150%]"}`}
      >
        <div className="flex flex-col gap-1 mb-4">
          {NAV_LINKS.map(([path, icon, key]) => (
            <button
              key={path}
              onClick={() => {
                router.push(path);
                setMobileOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-right font-semibold
                ${isActive(path)
                  ? "bg-primary/10 text-primary dark:bg-white/10 dark:text-sky"
                  : "text-slate-600 dark:text-slate-300 hover:bg-primary/5 dark:hover:bg-white/5"}`}
            >
              <i className={`fa-solid ${icon} w-5 text-primary dark:text-sky`} />
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>

        <button
          className="w-full py-3.5 rounded-xl bg-gradient-to-l from-primary to-sky
            text-white font-bold shadow-md"
          onClick={() => {
            router.push("/contact");
            setMobileOpen(false);
          }}
        >
          <i className="fa-solid fa-phone ml-2" /> {t("nav.contactNow")}
        </button>
      </div>
    </>
  );
}
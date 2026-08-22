import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "context/ThemeContext";
import { LogoHeader } from "./logo";

const NAV_LINKS = [
  ["/", "home"],
  ["/about", "about"],
  ["/services", "services"],
  ["/projects", "projects"],
  ["/certifications", "certifications"],
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const pathname = usePathname();
  const { dark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = i18n.language?.startsWith("ar");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleLang = () => {
    i18n.changeLanguage(isAr ? "en" : "ar");
  };

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      <nav
        className={`site-nav fixed top-0 inset-x-0 z-[1000] flex items-center justify-between
          backdrop-blur-md bg-white/90 dark:bg-darksurface/90
          border-b border-primary/10 dark:border-white/10
          ${scrolled ? "shadow-soft" : ""}`}
        aria-label={t("a11y.mainNav")}
      >
        <Link href="/" className="flex items-center shrink-0 rounded-lg min-w-0">
          <LogoHeader />
        </Link>

        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {NAV_LINKS.map(([path, key]) => (
            <Link
              key={path}
              href={path}
              className={`nav-link ${isActive(path) ? "active" : ""}`}
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            title={isAr ? "English" : "العربية"}
            className="w-10 h-10 rounded-lg flex items-center justify-center
              text-slate-600 dark:text-slate-200 font-bold text-xs
              hover:bg-primary/10 hover:text-primary
              dark:hover:bg-white/10 dark:hover:text-sky transition-colors"
          >
            {isAr ? "EN" : "ع"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("a11y.toggleTheme")}
            title={t("a11y.toggleTheme")}
            className="w-10 h-10 rounded-lg flex items-center justify-center
              text-slate-600 dark:text-slate-200
              hover:bg-primary/10 hover:text-primary
              dark:hover:bg-white/10 dark:hover:text-sky transition-colors"
          >
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>

          <Link
            href="/contact"
            className="hidden lg:inline-flex btn-primary !px-5 !py-2.5 text-sm"
          >
            {t("nav.contact")}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-primary/10 dark:hover:bg-white/10 text-navy dark:text-white"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!mobileOpen}
        {...(!mobileOpen ? { inert: true } : {})}
        className={`site-nav-panel fixed inset-x-0 z-[999]
          bg-white/95 dark:bg-darksurface/95 backdrop-blur-lg
          border-b border-primary/10 dark:border-white/10
          px-4 sm:px-6 py-5 lg:hidden
          ${mobileOpen ? "block" : "hidden"}`}
      >
        <div className="flex flex-col gap-1 mb-4">
          {NAV_LINKS.map(([path, key]) => (
            <Link
              key={path}
              href={path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-start font-semibold
                ${isActive(path)
                  ? "bg-primary/10 text-primary dark:bg-white/10 dark:text-sky"
                  : "text-slate-600 dark:text-slate-300 hover:bg-primary/5 dark:hover:bg-white/5"}`}
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="btn-primary w-full"
          onClick={() => setMobileOpen(false)}
        >
          {t("nav.contactNow")}
        </Link>
      </div>
    </>
  );
}

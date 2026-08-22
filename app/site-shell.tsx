"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import "aos/dist/aos.css";

import FloatingButtons from "components/common/floatingButton";
import Footer from "components/common/Footer";
import Header from "components/common/Navbar";
import ScrollToTop from "utils/ScrollToTop";
import CallToAction from "components/common/cta";

import { fetchContact } from "store/contactSlice";
import { fetchHero } from "store/heroSlice";
import { fetchAbout } from "store/aboutSlice";
import { fetchContractors } from "store/contractorsSlice";
import { fetchClients } from "store/clientsSlice";
import { fetchProjects } from "store/projectsSlice";
import { fetchTeam } from "store/teamSlice";
import { fetchCertifications } from "store/certificationsSlice";

const CTA_PATHS = ["/", "/services", "/projects", "/certifications"];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const isAdmin = pathname === "/admin" || pathname?.startsWith("/admin/");
  const showCTA = CTA_PATHS.includes(pathname || "") && !isAdmin;

  useEffect(() => {
    const applyDirection = (lng: string) => {
      const isAr = (lng || "ar").startsWith("ar");
      document.documentElement.dir = isAr ? "rtl" : "ltr";
      document.documentElement.lang = isAr ? "ar" : "en";
    };
    applyDirection(i18n.language);
    i18n.on("languageChanged", applyDirection);
    return () => {
      i18n.off("languageChanged", applyDirection);
    };
  }, [i18n]);

  useEffect(() => {
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    (async () => {
      const { default: AOS } = await import("aos");
      if (cancelled) return;
      AOS.init({
        duration: reduce ? 0 : 500,
        once: true,
        disable: reduce,
        easing: "ease-out-cubic",
      });
    })();

    dispatch(fetchHero() as any);
    dispatch(fetchAbout() as any);
    dispatch(fetchContact() as any);
    dispatch(fetchContractors() as any);
    dispatch(fetchClients() as any);
    dispatch(fetchProjects() as any);
    dispatch(fetchTeam() as any);
    dispatch(fetchCertifications() as any);

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t("a11y.skipToContent")}
      </a>
      <ScrollToTop />
      {!isAdmin && <Header />}
      {!isAdmin && <FloatingButtons />}
      <div id="main-content">{children}</div>
      {showCTA && <CallToAction />}
      {!isAdmin && <Footer />}
    </>
  );
}

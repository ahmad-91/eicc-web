// src/App.jsx
import { useState, lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { ThemeProvider } from "context/ThemeContext";

import "./i18n/i18n"; // ← إعداد i18next

import FloatingButtons from "components/common/floatingButton";
import Footer from "components/common/Footer";
import Header from "components/common/Navbar";
import ScrollToTop from "utils/ScrollToTop";
import Preloader from "components/common/Preloader";
import ZhaErrorPage from "pages/ErrorPage";

import { fetchContact } from "./store/contactSlice";

import { fetchHero } from "store/heroSlice";
import { fetchAbout } from "store/aboutSlice";

import AOS from "aos";
import "aos/dist/aos.css";
import HomePage from "pages/HomePage";
import "css/index.css";
import CertificationsPage from "pages/CertificatePage";
import ContactPage from "pages/ContactPage";
import ServicesPage from "pages/ServicesPage";
import ProjectsPage from "pages/ProjectsPage";
import AboutPage from "pages/AboutPage";
import { ZHAAdmin } from "components/admin";
import { fetchContractors } from "store/contractorsSlice";
import { fetchClients } from "store/clientsSlice";
import { fetchProjects } from "store/projectsSlice";
import { fetchTeam } from "store/teamSlice";
import { fetchAccount } from "store/authSlice";
import CallToAction from "components/common/cta";
import ProjectPage from "pages/ProjectDetailPage";
import { fetchCertifications } from "store/certificationsSlice";
/*const ZHAAdmin = lazy(() => import("components/admin/ZHAAdmin"));*/

/* ══════════════════════════════════════════
   مسارات معروفة — أي مسار غيرها بيوقع عـ *
══════════════════════════════════════════ */
const KNOWN_STATIC_PATHS = [
  "/",
  "/certifications",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/admin",
];

function isKnownPath(pathname) {
   return KNOWN_STATIC_PATHS.includes(pathname)  ;
}

/* ══════════════════════════════════════════
   App
══════════════════════════════════════════ */
export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { i18n } = useTranslation();
  const isAdmin = location.pathname === "/admin";
  const isHome = location.pathname === "/";
  const showCTA = isKnownPath(location.pathname) && !isAdmin;

  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // ← ضبط اتجاه الصفحة (RTL/LTR) حسب اللغة الحالية، وعند أي تبديل لاحق
  useEffect(() => {
    const applyDirection = (lng) => {
      document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lng;
    };

    applyDirection(i18n.language);
    i18n.on("languageChanged", applyDirection);

    return () => {
      i18n.off("languageChanged", applyDirection);
    };
  }, [i18n]);

  useEffect(() => {
    // AOS بيتحمل من Preloader نفسه عند onDone، بس احتياطياً:
   /// if (preloaderDone)
       {
      AOS.init({
        duration: 1000,
        once: true,
        easing: "ease-out-cubic",
      });
    }

    dispatch(fetchHero());
    dispatch(fetchAbout());
    dispatch(fetchContact());
    dispatch(fetchContractors());
    dispatch(fetchClients());
    dispatch(fetchProjects());
    dispatch(fetchTeam());
    dispatch(fetchAccount());
    dispatch(fetchCertifications());
  }, [dispatch, preloaderDone]);

  return (
    <ThemeProvider>
      <ScrollToTop />

      {/* الـ Preloader دايماً فوق */}
     

         <>
          {!isAdmin && <Header />}
          <FloatingButtons />

          <Suspense>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<ZHAAdmin />} />
              <Route path="*" element={<ZhaErrorPage />} />
            </Routes>
          </Suspense>

          {showCTA && (
            <>
              <CallToAction />
             
            </>
          )}
           <Footer />
        </>
     </ThemeProvider>
  );
}
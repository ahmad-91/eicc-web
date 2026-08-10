// src/pages/HomePage.jsx
 import { AboutPreviewSection } from "components/about/AboutPreviewSection";
import { ServicesSection } from "components/services/ServicesSection";

import { VmvSection } from "components/about/VmvSection";

import { SectorsSection } from "components/services/SectorsSection";
 import { CertificationsPreviewSection } from "components/certifications/CertificationsPreviewSection";
 import { HeroSection } from "components/hero/HeroSection";
import { ProjectsPreviewSection } from "components/projects/ProjectsPreviewSection.jsx";
import   ClientsMarqueeSection   from "components/services/ClientsMarqueeSection.jsx";
import FeaturesSection from "components/about/features";
import CallToAction from "components/common/cta";
import ContractorsMarqueeSection from "components/services/ContractorsSection";

/* ══════════════════════════════════════════════════════
   HomePage
   Props:
   • onServiceClick — (ServiceData) => void
     يجيها من App ويمررها لـ Services وHero
══════════════════════════════════════════════════════ */
export default function HomePage({ onServiceClick }) {
 
  // اجلب القيم المناسبة حسب اختيار المدير

  // ✅ خلص التحميل وما في مشاريع — اخفي القسم كله

  return (
    <>
      <main>
        <HeroSection />
        <FeaturesSection/>
         <ServicesSection />
         <SectorsSection />
        <ProjectsPreviewSection />
        <ClientsMarqueeSection />
                <CertificationsPreviewSection />

        <ContractorsMarqueeSection/>
       </main>
    </>
  );
}

import { ServicesSection } from "components/services/ServicesSection";
import { SectorsSection } from "components/services/SectorsSection";
import { CertificationsPreviewSection } from "components/certifications/CertificationsPreviewSection";
import { HeroSection } from "components/hero/HeroSection";
import { ProjectsPreviewSection } from "components/projects/ProjectsPreviewSection.jsx";
import ClientsMarqueeSection from "components/services/ClientsMarqueeSection.jsx";
import FeaturesSection from "components/about/features";
import ContractorsMarqueeSection from "components/services/ContractorsSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <SectorsSection />
      <ProjectsPreviewSection />
      <ClientsMarqueeSection />
      <CertificationsPreviewSection />
      <ContractorsMarqueeSection />
    </main>
  );
}

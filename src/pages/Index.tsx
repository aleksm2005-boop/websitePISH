import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ProductsSection from "@/components/ProductsSection";
import LabsSection from "@/components/LabsSection";
import LicensesSection from "@/components/LicensesSection";
import TeamSection from "@/components/TeamSection";
import PartnersSection from "@/components/PartnersSection";
import ReportingSection from "@/components/ReportingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AuroraCanvasBackground from "@/components/AuroraCanvasBackground";

const Index = () => {
  return (
    <div className="min-h-screen font-body relative">
      <Navbar />
      {/* Фон из 6_1: включается после первого экрана */}
      <AuroraCanvasBackground showAfterFirstScreen />
      <main className="relative z-10">
        <HeroSection />
        <MissionSection />
        <ProductsSection />
        <LabsSection />
        <LicensesSection />
        <TeamSection />
        <PartnersSection />
        <ReportingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

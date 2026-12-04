import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { VehiclesSection } from "@/components/sections/VehiclesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VehiclesSection />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUsSection />
      <ServiceAreasSection />
      <ContactSection />
      <FinalCTASection />
    </>
  );
}

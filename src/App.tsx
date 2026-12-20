import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ResidentialSection } from "./components/ResidentialSection";
import { CommercialSection } from "./components/CommercialSection";
import { WhyChooseSection } from "./components/WhyChooseSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { ContactSection } from "./components/ContactSection";
import { LocationPresenceSection } from "./components/LocationPresenceSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import type { PropertyType, ServiceRequired } from "./types";

export function App() {
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyType>("Residential");
  const [selectedService, setSelectedService] =
    useState<ServiceRequired>("Installation");

  const jumpToContact = (
    property: PropertyType,
    service?: ServiceRequired
  ) => {
    setSelectedProperty(property);
    if (service) setSelectedService(service);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-charcoal">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection
          onSelectService={(service) => jumpToContact("Residential", service)}
        />
        <ResidentialSection
          onRequestResidential={() => jumpToContact("Residential")}
        />
        <CommercialSection
          onRequestCommercial={() => jumpToContact("Commercial")}
        />
        <WhyChooseSection />
        <HowItWorksSection />
        <ContactSection
          selectedProperty={selectedProperty}
          selectedService={selectedService}
        />
        <LocationPresenceSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
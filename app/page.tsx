import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { GreenTechnologiesSection } from "@/components/sections/green-technologies-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { FactsSection } from "@/components/sections/facts-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { ClientsMapSection } from "@/components/sections/clients-map-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FooterSection } from "@/components/sections/footer-section";
import { ContactModal } from "@/components/contact-modal";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FactsSection />
      <GreenTechnologiesSection />
      <PhilosophySection />
      <TechnologySection />
      <GallerySection />
      <ClientsMapSection />
      <ContactSection />
      <FooterSection />
      <ContactModal />
    </main>
  );
}

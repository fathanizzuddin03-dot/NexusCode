import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import ContactFooter from "@/components/ContactFooter";

const HERO_IMG = null;

const SCREENSHOTS = [null, null, null, null, null];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection heroImage={HERO_IMG} />
      <PortfolioSection screenshots={SCREENSHOTS} />
      <ServicesSection />
      <WhyUsSection />
      <ContactFooter />
    </div>
  );
}

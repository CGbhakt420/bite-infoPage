import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import VelocityMarquee from "@/components/VelocityMarquee";
import RoiSection from "@/components/RoiSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import DualScrollShowcase from "@/components/DualScrollShowcase";
import ComparisonTable from "@/components/ComparisonTable";
import KitchenTicker from "@/components/KitchenTicker";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import Footer from "@/components/Footer";

const Index = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const handleCtaClick = () => {
    setIsFormOpen(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCtaClick={handleCtaClick} />
      <HeroSection onCtaClick={handleCtaClick} />
      <div ref={formRef}>
        <ContactForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      </div>
      <VelocityMarquee />
      <DualScrollShowcase />
      <FeaturesGrid />
      <RoiSection />
      <ComparisonTable />
      <KitchenTicker />
      <TestimonialMarquee />
      <Footer onCtaClick={handleCtaClick} />
    </div>
  );
};

export default Index;

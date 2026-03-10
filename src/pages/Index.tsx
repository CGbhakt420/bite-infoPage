import { useEffect, useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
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
  const location = useLocation();

  const handleCtaClick = () => {
    setIsFormOpen(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  useEffect(() => {
    if (!location.hash) return;
    if (location.hash === "#contact") {
      setIsFormOpen(true);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
      return;
    }

    const target = document.querySelector(location.hash);
    if (!target) return;
    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth" });
    }, 0);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Bite — Digital QR Ordering for Restaurants</title>
        <meta name="description" content="Zero hardware. Faster table turnover. Pure profit. The modern QR-ordering platform for restaurants." />
        <meta name="keywords" content="Bite, dequeue bite, digital ordering systems for restaurants, Restaurant pos, pos for restaurants, ordering, restaurant technology, digital menus, table turnover, restaurant software, contactless ordering, QR code ordering, mobile restaurant ordering, contactless dining, restaurant automation, food ordering system, digital restaurant solutions, table service technology, quick service restaurant software, dine-in ordering platform, restaurant management system, customer experience enhancement, payment processing for restaurants, menu management software, order management system, restaurant digital transformation, no-hardware POS, cloud-based restaurant software, restaurant operations optimization" />
        <link rel="canonical" href="https://info.bite.dequeue.co.in" />
        <meta property="og:title" content="Bite — Digital QR Ordering for Restaurants" />
        <meta property="og:description" content="Zero hardware. Faster table turnover. Pure profit. The modern QR-ordering platform for restaurants." />
        <meta property="og:image" content="https://info.bite.dequeue.co.in/logo.jpg" />
        <meta property="og:url" content="https://info.bite.dequeue.co.in" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bite — Digital QR Ordering for Restaurants" />
        <meta name="twitter:description" content="Zero hardware. Faster table turnover. Pure profit. The modern QR-ordering platform for restaurants." />
        <meta name="twitter:image" content="https://info.bite.dequeue.co.in/logo.jpg" />
        <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Bite",
          "url": "https://info.bite.dequeue.co.in",
          "logo": "https://info.bite.dequeue.co.in/logo.jpg",
          "description": "The modern QR-ordering platform for restaurants. Zero hardware, faster table turnover, pure profit.",
          "sameAs": [
            "https://twitter.com/bite",
            "https://facebook.com/bite"
          ]
        })}
        </script>
      </Helmet>
      <Navbar onCtaClick={handleCtaClick} />
      <HeroSection onCtaClick={handleCtaClick} />
      <div ref={formRef} id="contact">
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

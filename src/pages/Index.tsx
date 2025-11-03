import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Highlights from "@/components/Highlights";
import Portfolio from "@/components/Portfolio";
import Reviews from "@/components/Reviews";
import Certifications from "@/components/Certifications";
import About from "@/components/About";
import StoreTour from "@/components/StoreTour";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // After loading completes, if a hash is present, scroll to that section
  useEffect(() => {
    if (!isLoading) {
      const hash = location.hash?.replace('#', '');
      if (hash) {
        // small delay to ensure sections are rendered
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    }
  }, [isLoading, location.hash]);

  return (
    <div className="min-h-screen">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      {!isLoading && (
        <>
          <Navigation />
          <Hero />
          <Services />
          <Highlights />
          <Portfolio />
          <Reviews />
          <About />
          <StoreTour />
          <Certifications />
          <Contact />
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
};

export default Index;

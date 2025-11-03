import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import currentPhoto from "@/assets/current photo.jpg";
import withWorkers from "@/assets/with workers.jpg";

const heroImages = [
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&h=1080&fit=crop",
  currentPhoto,
  withWorkers,
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop",
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden animate-fade-in">
      {/* Background Images */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={image}
            alt={`Hero ${index + 1}`}
            className="w-full h-full object-cover gpu-accelerated"
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 content-max-width">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Naidile Makeup Studio
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 font-medium">
              Bridal & Glam Makeup Specialists
            </p>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
              Transform your special moments with our expert makeup artistry.
              Professional bridal makeup, party makeup, and beauty services tailored to perfection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-[#FF8A65] hover:bg-[#FF7043] text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 gpu-accelerated px-8 py-6 text-base md:text-lg"
                onClick={() => scrollToSection("portfolio")}
              >
                View Portfolio
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="relative group border-2 border-[#FF8A65] text-white bg-white/10 hover:bg-[#FF8A65] hover:text-white font-semibold backdrop-blur-md transition-all duration-300 hover-popup gpu-accelerated px-8 py-6 text-base md:text-lg shadow-lg hover:shadow-2xl animate-breathe overflow-visible"
                onClick={() => scrollToSection("contact")}
              >
                {/* Always Visible Peach Glow Effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF8A65]/40 via-[#FF7043]/40 to-[#FF8A65]/40 blur-lg -z-0 animate-pulse-slow pointer-events-none"></div>
                <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-[#FF8A65]/20 via-[#FF7043]/20 to-[#FF8A65]/20 blur-xl -z-10 animate-pulse-slow pointer-events-none" style={{ animationDelay: '0.5s' }}></div>
                
                {/* Enhanced Glow on Hover */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF8A65]/60 via-[#FF7043]/60 to-[#FF8A65]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-0 pointer-events-none"></div>
                <div className="absolute -inset-3 rounded-lg bg-gradient-to-r from-[#FF8A65]/30 via-[#FF7043]/30 to-[#FF8A65]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10 pointer-events-none"></div>
                
                {/* Button Content */}
                <span className="relative z-10">
                  Book Consultation
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all hover:scale-110 gpu-accelerated z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all hover:scale-110 gpu-accelerated z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

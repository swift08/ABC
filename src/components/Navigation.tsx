import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Home, Palette, Image, MessageSquare, User, Award, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/just logo.png";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Home", id: "home", icon: <Home className="w-4 h-4" /> },
    { label: "Services", id: "services", hasDropdown: true, icon: <Palette className="w-4 h-4" /> },
    { label: "Portfolio", id: "portfolio", icon: <Image className="w-4 h-4" /> },
    { label: "Reviews", id: "reviews", icon: <MessageSquare className="w-4 h-4" /> },
    { label: "About", id: "about", icon: <User className="w-4 h-4" /> },
    { label: "Certifications", id: "certifications", icon: <Award className="w-4 h-4" /> },
    { label: "Contact", id: "contact", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="flex items-center gap-3 cursor-pointer group relative"
          >
            {/* Highlighted glow around logo */}
            <div className="absolute inset-0 -inset-2 rounded-full bg-[#FF8A65]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0 animate-pulse-slow" />
            
            {/* Breathing animation container */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF8A65]/30 via-[#FFB08A]/20 to-transparent blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-slow" />
              <img
                src={logo}
                alt="Naidile Makeup Studio Logo"
                className="relative h-12 w-12 md:h-14 md:w-14 object-contain animate-breathe z-10 drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300 group-hover:scale-110"
              />
            </div>
            
            <div className="hidden sm:block relative z-10">
              <h1 className="text-lg md:text-xl font-bold text-[#3D2B1F] group-hover:text-[#FF8A65] transition-colors duration-300">
                Naidile
              </h1>
              <p className="text-xs text-[#3D2B1F]/70 group-hover:text-[#FF8A65]/80 transition-colors duration-300">Makeup Studio</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2.5 text-sm font-semibold text-[#3D2B1F] bg-[#FFE6D8] hover:bg-[#FFD1B3] rounded-lg transition-all duration-300 relative group shadow-sm hover:shadow-lg hover:-translate-y-1 gpu-accelerated border border-[#FFDBC5]/50 hover:border-[#FF8A65]/30"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-lg bg-[#FF8A65]/0 group-hover:bg-[#FF8A65]/20 blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 -z-0" />
                
                <span className="flex items-center gap-2 relative z-10">
                  <span className="transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF8A65]">
                    {item.icon}
                  </span>
                  <span className="group-hover:text-[#FF8A65] transition-colors duration-300">
                    {item.label}
                  </span>
                  {item.hasDropdown && <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />}
                </span>
              </button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href="https://www.facebook.com/Naidilemakeupstudioandbeautysalon/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-white bg-[#1877F2] hover:bg-[#166FE5] rounded-lg transition-all duration-300 shadow-md hover:shadow-xl hover:scale-110 gpu-accelerated"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/naidile_makeup_studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-white bg-gradient-to-br from-[#E4405F] to-[#F77737] hover:from-[#D42D4C] hover:to-[#E6601D] rounded-lg transition-all duration-300 shadow-md hover:shadow-xl hover:scale-110 gpu-accelerated"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#FF8A65]/20 shadow-lg animate-fade-in">
            <div className="container mx-auto px-4 py-6 flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-base font-semibold text-[#3D2B1F] bg-[#FFE6D8] hover:bg-[#FFD1B3] rounded-lg transition-all duration-300 px-4 py-3 flex items-center gap-2 shadow-sm hover:shadow-lg hover:-translate-y-0.5 border border-[#FFDBC5]/50 hover:border-[#FF8A65]/30 relative group"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-lg bg-[#FF8A65]/0 group-hover:bg-[#FF8A65]/20 blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100" />
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="group-hover:text-[#FF8A65] transition-colors duration-300">
                      {item.icon}
                    </span>
                    <span className="group-hover:text-[#FF8A65] transition-colors duration-300">
                      {item.label}
                    </span>
                  </span>
                </button>
              ))}
              <div className="flex gap-4 pt-4 border-t border-border">
                <a
                  href="https://www.facebook.com/Naidilemakeupstudioandbeautysalon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/naidile_makeup_studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

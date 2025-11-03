import { useState, useEffect, useRef } from "react";
import { Palette, Scissors, Sparkles, Droplets, ChevronDown, ChevronUp, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Service {
  id: string;
  title: string;
}

interface ServiceCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  services: Service[];
  bgGradient: string;
  accentColor: string;
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "facial",
    title: "Facial Treatments",
    icon: <Droplets className="w-8 h-8" />,
    bgGradient: "from-[#E8E2D6] via-[#E0D8CA] to-[#D8CEBE]",
    accentColor: "#B8A082",
    services: [
      { id: "1", title: "Glow Facials" },
      { id: "2", title: "Detan & Clean-Up" },
      { id: "3", title: "Fruit Facials" },
      { id: "4", title: "Anti-Aging Gold Facials" },
      { id: "5", title: "Luxury bridal Facials" },
      { id: "6", title: "Hydra Facials" },
      { id: "7", title: "Skin Tightening" },
      { id: "8", title: "Anti Tan" },
    ],
  },
  {
    id: "threading",
    title: "Threading & Waxing",
    icon: <Sparkles className="w-8 h-8" />,
    bgGradient: "from-[#F4E8E0] via-[#EFDDD4] to-[#E8D2C8]",
    accentColor: "#C9A882",
    services: [
      { id: "1", title: "Eyebrow Threading" },
      { id: "2", title: "Upper Lip" },
      { id: "3", title: "Full Face Threading" },
      { id: "4", title: "Forehead & Chin Threading" },
      { id: "5", title: "Underarm Waxing" },
      { id: "6", title: "Full Hand Waxing" },
      { id: "7", title: "Half Leg / Full Leg Waxing" },
      { id: "8", title: "Professional hand wax" },
      { id: "9", title: "Professional leg wax" },
      { id: "10", title: "Brazilian / Bikini Wax" },
      { id: "11", title: "Face Wax" },
      { id: "12", title: "honey wax" },
      { id: "13", title: "brown chocolate" },
      { id: "14", title: "white chocolate" },
      { id: "15", title: "rica" },
      { id: "16", title: "roll on wax" },
      { id: "17", title: "Liposolubale" },
      { id: "18", title: "hydrasolubale" },
    ],
  },
  {
    id: "manicure",
    title: "Manicure & Pedicure",
    icon: <Sparkles className="w-8 h-8" />,
    bgGradient: "from-[#F4E8E0] via-[#EFDDD4] to-[#E8D2C8]",
    accentColor: "#C9A882",
    services: [
      { id: "1", title: "Basic Manicure/Pedicure" },
      { id: "2", title: "Spa Manicure/Pedicure" },
      { id: "3", title: "Crystal pedicure" },
      { id: "4", title: "Gel Polish" },
      { id: "5", title: "Nail Art" },
      { id: "6", title: "Gel -X Extensions" },
      { id: "7", title: "Nail Extensions" },
      { id: "8", title: "Feet polish" },
      { id: "9", title: "Feet extensions" },
      { id: "10", title: "Arts" },
    ],
  },
  {
    id: "hair",
    title: "Hair Services",
    icon: <Scissors className="w-8 h-8" />,
    bgGradient: "from-[#F5E6D3] via-[#F0DDC8] to-[#E8D4BB]",
    accentColor: "#D4A574",
    services: [
      { id: "1", title: "Haircut (Basic / Stylish)" },
      { id: "2", title: "Kids Haircut" },
      { id: "3", title: "Hair Wash + Blow Dry" },
      { id: "4", title: "Hair Spa (Loreal/Matrix)" },
      { id: "5", title: "Dandruff/Hairfall Treatment" },
    ],
  },
  {
    id: "haircoloring",
    title: "Hair Coloring",
    icon: <Palette className="w-8 h-8" />,
    bgGradient: "from-[#FFE8DC] via-[#FFE0D0] to-[#FFD6C4]",
    accentColor: "#FF8A65",
    services: [
      { id: "1", title: "Global Hair Colour (Ammonia-Free)" },
      { id: "2", title: "Root Touch-Up" },
      { id: "3", title: "Highlights (Streaks / Fashion Colour)" },
      { id: "4", title: "Ombre / Balayage" },
      { id: "5", title: "Smoothening" },
      { id: "6", title: "Straightening" },
      { id: "7", title: "nanoplastia" },
      { id: "8", title: "botox" },
    ],
  },
  {
    id: "makeup",
    title: "Makeup Services",
    icon: <Palette className="w-8 h-8" />,
    bgGradient: "from-[#FFE8DC] via-[#FFE0D0] to-[#FFD6C4]",
    accentColor: "#FF8A65",
    services: [
      { id: "1", title: "Basic Makeup" },
      { id: "2", title: "Party Makeup (HD)" },
      { id: "3", title: "Airbrush Makeup" },
      { id: "4", title: "Engagement Makeup" },
      { id: "5", title: "Bridal Makeup Packages (Customizable)" },
    ],
  },
  {
    id: "bridal",
    title: "Bridal & Occasion Packages",
    icon: <Heart className="w-8 h-8" />,
    bgGradient: "from-[#FFE8DC] via-[#FFE0D0] to-[#FFD6C4]",
    accentColor: "#FF8A65",
    services: [
      { id: "1", title: "Pre-Bridal (Full Body Wax, Facial, Cleanup, Threading, Bleach, DTan, Pedicure, Manicure)" },
      { id: "2", title: "Haldi & Mehendi Look" },
      { id: "3", title: "Muhurtam and Reception Makeup + Hairstyle + Draping" },
      { id: "4", title: "Bridal Packages" },
      { id: "5", title: "Custom Packages" },
    ],
  },
  {
    id: "hairstyling",
    title: "Hairstyling & Draping",
    icon: <Scissors className="w-8 h-8" />,
    bgGradient: "from-[#F5E6D3] via-[#F0DDC8] to-[#E8D4BB]",
    accentColor: "#D4A574",
    services: [
      { id: "1", title: "Basic Hairstyle" },
      { id: "2", title: "Advanced Hairstyle" },
      { id: "3", title: "Saree Draping (Normal / Modern)" },
      { id: "4", title: "Box Pleating / Lehenga Dupatta Draping" },
    ],
  },
  {
    id: "advanced",
    title: "Advanced Beauty Services",
    icon: <Sparkles className="w-8 h-8" />,
    bgGradient: "from-[#E8E2D6] via-[#E0D8CA] to-[#D8CEBE]",
    accentColor: "#B8A082",
    services: [
      { id: "1", title: "Head Massage (Coconut Oil, Castor Oil, Almond Oil, Olive Oil)" },
      { id: "2", title: "Henna Application" },
      { id: "3", title: "Face D- Tan Normal" },
      { id: "4", title: "Face D-tan Professional" },
      { id: "5", title: "Hand D- Tan" },
      { id: "6", title: "Microblading" },
      { id: "7", title: "Ombre Powder Combination" },
      { id: "8", title: "Lash Lift" },
      { id: "9", title: "Lash Tint" },
      { id: "10", title: "Lash Extensions" },
      { id: "11", title: "Lip Correction" },
      { id: "12", title: "Lip Color" },
      { id: "13", title: "Korean BB Glow" },
    ],
  },
];

const Services = () => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["facial"])
  );
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    serviceCategories.forEach((category) => {
      const element = sectionRefs.current[category.id];
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections((prev) => new Set(prev).add(category.id));
              }
            });
          },
          { threshold: 0.1 }
        );

        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section id="services" className="py-10 md:py-12 bg-gradient-to-b from-background via-secondary/30 to-background animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-10 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#3D2B1F] via-[#8B6F47] to-[#3D2B1F] bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-lg text-[#3D2B1F]/80 max-w-2xl mx-auto font-light">
            Discover our premium beauty services tailored to enhance your natural elegance
          </p>
        </div>

        {/* Service Categories */}
        <div className="space-y-6 md:space-y-8">
          {serviceCategories.map((category, index) => {
            const isExpanded = expandedCategories.has(category.id);
            const isVisible = visibleSections.has(category.id);

            return (
              <div
                key={category.id}
                ref={(el) => {
                  sectionRefs.current[category.id] = el;
                }}
                className={`transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card
                  className={`overflow-hidden border-2 transition-all duration-500 cursor-pointer group ${
                    isExpanded
                      ? `border-[#FF8A65]/40 shadow-2xl shadow-[#FF8A65]/10 bg-gradient-to-br ${category.bgGradient}`
                      : "border-transparent hover:border-[#FF8A65]/20 shadow-lg hover:shadow-xl bg-gradient-to-br from-[#FFF9F5] to-[#FFEFE5]"
                  }`}
                >
                  {/* Category Header */}
                  <div
                    onClick={() => toggleCategory(category.id)}
                    className={`p-6 md:p-8 transition-all duration-500 ${
                      isExpanded
                        ? `bg-gradient-to-r ${category.bgGradient}`
                        : "bg-gradient-to-r from-[#FFF9F5] to-[#FFEFE5] hover:from-[#FFEFE5] hover:to-[#FFE8DC]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 md:gap-6">
                        <div
                          className={`p-3 md:p-4 rounded-2xl transition-all duration-500 ${
                            isExpanded
                              ? "bg-white/90 shadow-lg scale-110"
                              : "bg-white/60 group-hover:bg-white/80 group-hover:scale-105"
                          }`}
                          style={{
                            color: isExpanded ? category.accentColor : "#8B6F47",
                          }}
                        >
                          {category.icon}
                        </div>
                        <div>
                          <h3
                            className={`text-2xl md:text-3xl font-bold mb-1 transition-colors duration-300 ${
                              isExpanded
                                ? "text-[#3D2B1F]"
                                : "text-[#3D2B1F] group-hover:text-[#8B6F47]"
                            }`}
                          >
                            {category.title}
                          </h3>
                          <p className="text-sm text-[#3D2B1F]/70">
                            {category.services.length} Services Available
                          </p>
                        </div>
                      </div>
                      <div
                        className={`p-2 rounded-full transition-all duration-500 ${
                          isExpanded
                            ? "bg-white/90 shadow-lg rotate-180"
                            : "bg-white/60 group-hover:bg-white/80 group-hover:scale-110"
                        }`}
                        style={{
                          color: category.accentColor,
                        }}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-6 h-6" />
                        ) : (
                          <ChevronDown className="w-6 h-6" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Services List */}
                  <div
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div
                      className={`p-6 md:p-8 bg-gradient-to-b ${category.bgGradient} bg-opacity-50`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {category.services.map((service, serviceIndex) => (
                          <div
                            key={service.id}
                            className="group/service bg-white/80 backdrop-blur-sm rounded-xl p-4 md:p-5 border border-white/60 hover:border-[#FF8A65]/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                            style={{
                              transitionDelay: `${serviceIndex * 30}ms`,
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-2 h-2 rounded-full transition-all duration-300 group-hover/service:scale-150"
                                style={{ backgroundColor: category.accentColor }}
                              />
                              <h4 className="text-base md:text-lg font-semibold text-[#3D2B1F] group-hover/service:text-[#8B6F47] transition-colors duration-300">
                                {service.title}
                              </h4>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Special Offers Section */}
        <div className="mt-12 pt-12 border-t border-[#FF8A65]/20">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-[#3D2B1F]">
              Special Offers
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Card className="p-6 bg-gradient-to-r from-[#FFF9F5] via-[#FFEFE5] to-[#FFE8DC] border-2 border-[#FF8A65]/30 group cursor-pointer hover:border-[#FF8A65]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#FF8A65]/10 rounded-xl group-hover:bg-[#FF8A65]/20 transition-colors duration-300">
                  <Heart className="w-6 h-6 text-[#FF8A65]" />
                </div>
                <h4 className="text-lg md:text-xl font-semibold text-[#3D2B1F] group-hover:text-[#8B6F47] transition-colors duration-300">
                  Monthly Membership Available
                </h4>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-r from-[#FFF9F5] via-[#FFEFE5] to-[#FFE8DC] border-2 border-[#FF8A65]/30 group cursor-pointer hover:border-[#FF8A65]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#FF8A65]/10 rounded-xl group-hover:bg-[#FF8A65]/20 transition-colors duration-300">
                  <Sparkles className="w-6 h-6 text-[#FF8A65]" />
                </div>
                <h4 className="text-lg md:text-xl font-semibold text-[#3D2B1F] group-hover:text-[#8B6F47] transition-colors duration-300">
                  Festival & Bridal Combo Offers
                </h4>
              </div>
            </Card>
          </div>
        </div>

        {/* Home Services Note */}
        <div className="mt-8 pt-8 border-t border-[#FF8A65]/20">
          <div className="text-center">
            <div className="inline-block p-5 md:p-6 rounded-xl bg-gradient-to-r from-[#FFF9F5] via-[#FFEFE5] to-[#FFE8DC] border-2 border-[#FF8A65]/30 group cursor-pointer hover:border-[#FF8A65]/50 hover:shadow-xl transition-all duration-300 animate-fade-in">
              <p className="text-[#3D2B1F] font-medium text-sm md:text-base group-hover:text-[#8B6F47] transition-colors duration-300">
                <span className="font-bold" style={{ color: "#FF8A65" }}>
                  Note:
                </span>{" "}
                If you’d like to book a makeup service with our professional artists, please make a pre-booking or take an appointment in advance, as we coordinate with our certified makeup professionals beforehand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

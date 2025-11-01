import { useState } from "react";
import { Sparkles, Heart, PartyPopper, Airplay, Clock, Scissors, Palette, Droplets, Home } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
  priceRange: string;
  category: string;
}

const makeupServices: Service[] = [
  {
    id: "light-makeup",
    icon: <Palette className="w-8 h-8" />,
    title: "Light Makeup",
    description: "Natural, fresh everyday look",
    details: "Perfect for casual occasions and daytime events. A subtle, natural makeup look that enhances your features while keeping it light and fresh.",
    priceRange: "₹2,000 - ₹4,000",
    category: "makeup",
  },
  {
    id: "evening-makeup",
    icon: <PartyPopper className="w-8 h-8" />,
    title: "Evening Makeup",
    description: "Elegant looks for evening events",
    details: "Glamorous makeup perfect for evening parties, dinners, and special occasions. Enhanced features with a sophisticated finish that lasts all night.",
    priceRange: "₹4,000 - ₹8,000",
    category: "makeup",
  },
  {
    id: "bridal-package",
    icon: <Heart className="w-8 h-8" />,
    title: "Bridal Package",
    description: "Complete bridal makeup package",
    details: "Comprehensive bridal package including trial, consultation, and full bridal makeup with premium products. Ensures you look flawless on your special day.",
    priceRange: "₹15,000 - ₹35,000",
    category: "makeup",
  },
  {
    id: "basic-makeup",
    icon: <Palette className="w-8 h-8" />,
    title: "Basic Makeup",
    description: "Simple, elegant makeup for everyday",
    details: "Essential makeup service for daily wear or simple occasions. Light coverage with natural finish, perfect for those who prefer a subtle look.",
    priceRange: "₹1,500 - ₹3,000",
    category: "makeup",
  },
  {
    id: "party-makeup",
    icon: <PartyPopper className="w-8 h-8" />,
    title: "Party Makeup",
    description: "Glamorous looks for parties and celebrations",
    details: "Perfect for birthday parties, anniversaries, and festive celebrations. Bold and beautiful makeup that makes you stand out in the crowd.",
    priceRange: "₹3,500 - ₹7,000",
    category: "makeup",
  },
  {
    id: "trial-pre-wedding",
    icon: <Clock className="w-8 h-8" />,
    title: "Trial Pre-Wedding Makeup",
    description: "Preview your perfect bridal look",
    details: "Try different makeup styles before your wedding day. We work with you to find the perfect look that matches your vision, outfit, and personal style.",
    priceRange: "₹3,000 - ₹5,000",
    category: "makeup",
  },
  {
    id: "kryolan-waterproof",
    icon: <Droplets className="w-8 h-8" />,
    title: "Kryolan Waterproof Makeup",
    description: "Long-lasting waterproof makeup",
    details: "Professional Kryolan waterproof makeup that stays flawless even in heat and humidity. Perfect for long events and emotional moments.",
    priceRange: "₹5,000 - ₹12,000",
    category: "makeup",
  },
  {
    id: "bridal-hd",
    icon: <Airplay className="w-8 h-8" />,
    title: "Bridal Makeup - HD",
    description: "High-definition bridal makeup",
    details: "Advanced HD makeup technique for flawless, camera-ready bridal looks. Perfect for professional photography and videography.",
    priceRange: "₹18,000 - ₹30,000",
    category: "makeup",
  },
  {
    id: "bridal-makeup",
    icon: <Heart className="w-8 h-8" />,
    title: "Bridal Makeup",
    description: "Complete bridal transformation",
    details: "Our signature bridal makeup service includes consultation and complete bridal look using premium, long-lasting products that photograph beautifully.",
    priceRange: "₹12,000 - ₹25,000",
    category: "makeup",
  },
  {
    id: "bridal-complete",
    icon: <Sparkles className="w-8 h-8" />,
    title: "Bridal Makeup with Hair Styling and Saree Draping",
    description: "Complete bridal package with all services",
    details: "Comprehensive bridal package including makeup, hair styling, and saree draping. One-stop solution for your perfect bridal look.",
    priceRange: "₹20,000 - ₹45,000",
    category: "makeup",
  },
  {
    id: "stage-makeup",
    icon: <Airplay className="w-8 h-8" />,
    title: "Stage Makeup",
    description: "Professional makeup for stage performances",
    details: "Specialized stage makeup designed to look perfect under stage lights. Bold colors and long-lasting formulas for performances and shows.",
    priceRange: "₹4,000 - ₹10,000",
    category: "makeup",
  },
];

const hairServices: Service[] = [
  {
    id: "hair-straightening",
    icon: <Scissors className="w-8 h-8" />,
    title: "Hair Straightening",
    description: "Professional hair straightening treatment",
    details: "Advanced hair straightening treatment that gives you smooth, straight hair for months. Perfect for frizzy or curly hair.",
    priceRange: "₹5,000 - ₹15,000",
    category: "hair",
  },
  {
    id: "hair-smoothing",
    icon: <Droplets className="w-8 h-8" />,
    title: "Hair Smoothening",
    description: "Smooth and silky hair treatment",
    details: "Hair smoothening treatment that reduces frizz and adds shine. Makes your hair more manageable and easier to style.",
    priceRange: "₹4,000 - ₹12,000",
    category: "hair",
  },
  {
    id: "hair-rebonding",
    icon: <Scissors className="w-8 h-8" />,
    title: "Hair Rebonding",
    description: "Permanent hair straightening solution",
    details: "Chemical hair rebonding treatment that permanently straightens your hair. Ideal for extremely curly or unmanageable hair.",
    priceRange: "₹6,000 - ₹18,000",
    category: "hair",
  },
  {
    id: "hair-styling",
    icon: <Sparkles className="w-8 h-8" />,
    title: "Hair Styling",
    description: "Professional hairstyling services",
    details: "From elegant updos to flowing curls, we create hairstyles that complement your makeup and overall look. Includes styling and accessories.",
    priceRange: "₹2,000 - ₹8,000",
    category: "hair",
  },
  {
    id: "cysteine-treatment",
    icon: <Droplets className="w-8 h-8" />,
    title: "Cysteine Hair Treatment",
    description: "Advanced protein hair treatment",
    details: "Cysteine hair treatment that repairs damaged hair, reduces frizz, and adds strength and shine. Gentle formula suitable for all hair types.",
    priceRange: "₹5,000 - ₹15,000",
    category: "hair",
  },
];

const nailServices: Service[] = [
  {
    id: "manicure",
    icon: <Palette className="w-8 h-8" />,
    title: "Manicure",
    description: "Professional hand care and nail treatment",
    details: "Complete manicure service including nail shaping, cuticle care, hand massage, and polish. Keeps your hands looking beautiful and well-groomed.",
    priceRange: "₹500 - ₹1,500",
    category: "nails",
  },
  {
    id: "pedicure",
    icon: <Palette className="w-8 h-8" />,
    title: "Pedicure",
    description: "Professional foot care and nail treatment",
    details: "Complete pedicure service including foot soak, exfoliation, nail care, and polish. Perfect for healthy, beautiful feet.",
    priceRange: "₹600 - ₹1,800",
    category: "nails",
  },
];

const skinServices: Service[] = [
  {
    id: "skin-treatment",
    icon: <Droplets className="w-8 h-8" />,
    title: "Skin Treatment",
    description: "Customized skin care treatments",
    details: "Professional skin treatments tailored to your skin type. Includes cleansing, exfoliation, masks, and hydration for healthy, glowing skin.",
    priceRange: "₹2,000 - ₹5,000",
    category: "skin",
  },
  {
    id: "facial",
    icon: <Sparkles className="w-8 h-8" />,
    title: "Facial",
    description: "Rejuvenating facial treatments",
    details: "Complete facial treatment including deep cleansing, exfoliation, massage, mask, and moisturizing. Leaves your skin refreshed and glowing.",
    priceRange: "₹1,500 - ₹4,000",
    category: "skin",
  },
];

const allServices = [...makeupServices, ...hairServices, ...nailServices, ...skinServices];

const Services = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Services" },
    { id: "makeup", label: "Makeup Services" },
    { id: "hair", label: "Hair Care" },
    { id: "nails", label: "Nails" },
    { id: "skin", label: "Skin Care" },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? allServices
      : allServices.filter((service) => service.category === selectedCategory);

  return (
    <section id="services" className="py-16 md:py-20 bg-secondary animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional makeup and beauty services tailored to your needs
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? "bg-primary text-foreground shadow-lg"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
          {filteredServices.map((service) => (
            <Card
              key={service.id}
              className="p-6 cursor-pointer hover-popup bg-card border-border transition-all group"
              onClick={() => setSelectedService(service)}
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#3D2B1F]">{service.title}</h3>
              <p className="text-[#3D2B1F]/70 mb-4 leading-relaxed text-sm md:text-base">{service.description}</p>
              <span className="text-sm text-primary font-medium">
                Learn More →
              </span>
            </Card>
          ))}
        </div>

        {/* Home Services Section */}
        <div className="mt-12 pt-12 border-t border-border">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Home className="w-10 h-10 text-primary" />
              <h3 className="text-3xl md:text-4xl font-bold">Home Services Offered</h3>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We bring our professional services right to your doorstep
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 max-w-5xl mx-auto">
            <Card className="p-6 bg-card border-border text-center group cursor-pointer hover-popup transition-all duration-300 hover:bg-[#FF8A65]/5 hover:border-[#FF8A65] hover:shadow-lg gpu-accelerated">
              <h4 className="font-semibold mb-2 text-[#3D2B1F] group-hover:text-[#FF8A65] transition-colors duration-300">All Makeup Services</h4>
              <p className="text-sm text-[#3D2B1F]/70 group-hover:text-[#3D2B1F] transition-colors duration-300">Available at home</p>
            </Card>
            <Card className="p-6 bg-card border-border text-center group cursor-pointer hover-popup transition-all duration-300 hover:bg-[#FF8A65]/5 hover:border-[#FF8A65] hover:shadow-lg gpu-accelerated">
              <h4 className="font-semibold mb-2 text-[#3D2B1F] group-hover:text-[#FF8A65] transition-colors duration-300">Hair Styling</h4>
              <p className="text-sm text-[#3D2B1F]/70 group-hover:text-[#3D2B1F] transition-colors duration-300">Complete hair services</p>
            </Card>
            <Card className="p-6 bg-card border-border text-center group cursor-pointer hover-popup transition-all duration-300 hover:bg-[#FF8A65]/5 hover:border-[#FF8A65] hover:shadow-lg gpu-accelerated">
              <h4 className="font-semibold mb-2 text-[#3D2B1F] group-hover:text-[#FF8A65] transition-colors duration-300">Bridal Packages</h4>
              <p className="text-sm text-[#3D2B1F]/70 group-hover:text-[#3D2B1F] transition-colors duration-300">Full bridal services</p>
            </Card>
            <Card className="p-6 bg-card border-border text-center group cursor-pointer hover-popup transition-all duration-300 hover:bg-[#FF8A65]/5 hover:border-[#FF8A65] hover:shadow-lg gpu-accelerated">
              <h4 className="font-semibold mb-2 text-[#3D2B1F] group-hover:text-[#FF8A65] transition-colors duration-300">Party & Event Makeup</h4>
              <p className="text-sm text-[#3D2B1F]/70 group-hover:text-[#3D2B1F] transition-colors duration-300">All party makeup services</p>
            </Card>
          </div>
          
          <div className="text-center mt-8">
            <div className="inline-block p-4 rounded-lg bg-[#FF8A65]/10 border border-[#FF8A65]/30 group cursor-pointer hover:bg-[#FF8A65]/20 hover:border-[#FF8A65] hover:shadow-lg transition-all duration-300 animate-fade-in">
              <p className="text-[#3D2B1F] font-medium group-hover:text-[#FF8A65] transition-colors duration-300">
                <span className="font-bold text-[#FF8A65]">Note:</span> *Home service charges may apply. Contact us for more details.
              </p>
            </div>
          </div>
        </div>

        {/* Service Detail Modal */}
        <Dialog
          open={!!selectedService}
          onOpenChange={() => setSelectedService(null)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-3">
                <span className="text-primary">{selectedService?.icon}</span>
                {selectedService?.title}
              </DialogTitle>
              <DialogDescription className="text-base pt-4 space-y-4">
                <p className="text-foreground leading-relaxed">
                  {selectedService?.details}
                </p>
                <div className="bg-accent/50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Price Range
                  </p>
                  <p className="text-xl font-semibold text-primary">
                    {selectedService?.priceRange}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    *Prices may vary based on specific requirements
                  </p>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Services;

import { Heart, Sparkles, Home } from "lucide-react";
import { Card } from "@/components/ui/card";
import traditionalBridalImg from "@/assets/traditional bridal look.jpg";
import bridalImg24 from "@/assets/bridal makeup 24.jpg";
import bridalImg32 from "@/assets/bridal makeup 32.jpg";
import facialHighlightImg from "@/assets/facial highlights .jpg";

const Highlights = () => {
  const bridalHighlights = [
    {
      id: "1",
      image: traditionalBridalImg,
      title: "Traditional Bridal Look",
      description: "Elegant traditional bridal makeup with intricate details",
    },
    {
      id: "2",
      image: bridalImg24,
      title: "Modern Bridal Glam",
      description: "Contemporary bridal makeup with a modern twist",
    },
    {
      id: "3",
      image: bridalImg32,
      title: "Classic Bridal Beauty",
      description: "Timeless bridal elegance with perfect finishing",
    },
  ];

  const facialBenefits = [
    "Deep cleansing to remove dirt and impurities",
    "Exfoliation to remove dead skin cells",
    "Skin hydration and moisturization",
    "Reduced signs of aging",
    "Improved skin texture and tone",
    "Relaxing massage for stress relief",
    "Acne and blemish reduction",
    "Brightened and glowing complexion",
  ];

  const homeServices = [
    {
      title: "Bridal Makeup Services",
      description: "Complete bridal makeup packages including trial, HD makeup, waterproof makeup, and full bridal transformation. Available for home visits with all professional equipment and premium products.",
    },
    {
      title: "Party & Event Makeup",
      description: "All party makeup services including light makeup, evening makeup, party makeup, and stage makeup. Perfect for birthdays, anniversaries, and special celebrations at your location.",
    },
    {
      title: "Hair Styling Services",
      description: "Professional hair styling, straightening, smoothening, and rebonding services. Complete hair care solutions delivered to your home with expert stylists.",
    },
    {
      title: "Skin Care Services",
      description: "Facial and skin treatment services including deep cleansing facials, rejuvenating treatments, and customized skin care solutions tailored to your skin type.",
    },
  ];

  return (
    <section id="highlights" className="py-10 md:py-12 bg-background animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Business Highlights</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our signature services and exceptional results
          </p>
        </div>

        {/* Bridal Makeup Highlights */}
        <div className="mb-12 md:mb-16 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-[#FF8A65]" />
            <h3 className="text-3xl md:text-4xl font-bold">Bridal Makeup Highlights</h3>
          </div>
          <p className="text-[#3D2B1F] mb-6 max-w-3xl leading-relaxed text-base md:text-lg">
            Our bridal makeup services are designed to make you look absolutely stunning on your special day. 
            We specialize in creating timeless, elegant looks that photograph beautifully and last throughout 
            your entire celebration. From traditional to modern styles, we ensure every bride feels like a queen.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-6">
            {bridalHighlights.map((highlight) => (
              <Card key={highlight.id} className="overflow-hidden hover-popup">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={highlight.image}
                    alt={highlight.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110 gpu-accelerated"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-muted-foreground text-sm">{highlight.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Facial Highlights */}
        <div className="mb-12 md:mb-16 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-[#FF8A65]" />
            <h3 className="text-3xl md:text-4xl font-bold">Facial Highlights</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-center">
            <div>
              <p className="text-[#3D2B1F] mb-6 leading-relaxed text-base md:text-lg">
                Our professional facial services are designed to rejuvenate, hydrate, and restore your skin's 
                natural glow. Using premium products and advanced techniques, we provide customized treatments 
                tailored to your specific skin type and concerns. Whether you need deep cleansing, anti-aging 
                treatment, or acne care, our facial services leave your skin feeling refreshed and radiant.
              </p>
              
              <div className="bg-secondary p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-4 text-[#3D2B1F]">Key Benefits:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {facialBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#FF8A65] mt-1 font-bold">✓</span>
                      <span className="text-[#3D2B1F]/80 text-sm md:text-base">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="relative group">
              {/* Glow Animation */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8A65]/20 to-[#FF7043]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse blur-xl -z-0"></div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl hover-popup border-2 border-transparent group-hover:border-[#FF8A65]/30 transition-all duration-300">
                <img
                  src={facialHighlightImg}
                  alt="Facial Treatment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                />
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Home Services Highlights */}
        <div className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Home className="w-8 h-8 text-[#FF8A65]" />
            <h3 className="text-3xl md:text-4xl font-bold">Home Services Highlights</h3>
          </div>
          
          <p className="text-[#3D2B1F] mb-6 max-w-3xl leading-relaxed text-base md:text-lg">
            We understand that convenience matters. Our home services bring professional beauty treatments 
            directly to your doorstep. All our services are available for home visits, ensuring you look 
            your best without leaving the comfort of your home. Our team arrives fully equipped with all 
            necessary tools and premium products.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {homeServices.map((service, index) => (
              <Card key={index} className="p-6 hover-popup bg-card border-border">
                <h4 className="text-xl font-semibold mb-3 text-[#FF8A65]">{service.title}</h4>
                <p className="text-[#3D2B1F] leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>

          <div className="mt-6 bg-[#FF8A65]/10 border border-[#FF8A65]/20 p-6 rounded-lg text-center">
            <p className="text-[#3D2B1F]">
              <strong className="text-[#FF8A65]">Note:</strong> If you’d like to book a makeup service with our professional artists, please make a pre-booking or take an appointment in advance, as we coordinate with our certified makeup professionals beforehand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;


import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import images from assets
import img1 from "@/assets/IMG-20251101-WA0001.jpg";
import img2 from "@/assets/IMG-20251101-WA0002.jpg";
import img3 from "@/assets/IMG-20251101-WA0003.jpg";
import img4 from "@/assets/IMG-20251101-WA0004.jpg";
import img5 from "@/assets/IMG-20251101-WA0005.jpg";
import img7 from "@/assets/IMG-20251101-WA0007.jpg";
import img8 from "@/assets/IMG-20251101-WA0008.jpg";
import img9 from "@/assets/IMG-20251101-WA0009.jpg";
import img13 from "@/assets/IMG-20251101-WA0013.jpg";
import img14 from "@/assets/IMG-20251101-WA0014.jpg";
import img15 from "@/assets/IMG-20251101-WA0015.jpg";
import img16 from "@/assets/IMG-20251101-WA0016.jpg";
import img17 from "@/assets/IMG-20251101-WA0017.jpg";
import img39 from "@/assets/IMG-20251101-WA0039.jpg";
import img40 from "@/assets/IMG-20251101-WA0040.jpg";
import img42 from "@/assets/IMG-20251101-WA0042.jpg";
import img43 from "@/assets/IMG-20251101-WA0043.jpg";
import img45 from "@/assets/IMG-20251101-WA0045.jpg";
import img46 from "@/assets/IMG-20251101-WA0046.jpg";
import img47 from "@/assets/IMG-20251101-WA0047.jpg";
import img48 from "@/assets/IMG-20251101-WA0048.jpg";
import img49 from "@/assets/IMG-20251101-WA0049.jpg";
import img50 from "@/assets/IMG-20251101-WA0050.jpg";
import img51 from "@/assets/IMG-20251101-WA0051.jpg";
import img52 from "@/assets/IMG-20251101-WA0052.jpg";
import img53 from "@/assets/IMG-20251101-WA0053.jpg";
import img54 from "@/assets/IMG-20251101-WA0054.jpg";
import img55 from "@/assets/IMG-20251101-WA0055.jpg";
import img56 from "@/assets/IMG-20251101-WA0056.jpg";
import img57 from "@/assets/IMG-20251101-WA0057.jpg";
import img58 from "@/assets/IMG-20251101-WA0058.jpg";
import img59 from "@/assets/IMG-20251101-WA0059.jpg";
import img60 from "@/assets/IMG-20251101-WA0060.jpg";
import img61 from "@/assets/IMG-20251101-WA0061.jpg";
import img62 from "@/assets/IMG-20251101-WA0062.jpg";
import img63 from "@/assets/IMG-20251101-WA0063.jpg";
import img64 from "@/assets/IMG-20251101-WA0064.jpg";
import img65 from "@/assets/IMG-20251101-WA0065.jpg";
import img66 from "@/assets/IMG-20251101-WA0066.jpg";
import img67 from "@/assets/IMG-20251101-WA0067.jpg";
import img68 from "@/assets/IMG-20251101-WA0068.jpg";
import img69 from "@/assets/IMG-20251101-WA0069.jpg";
import img70 from "@/assets/IMG-20251101-WA0070.jpg";
import img71 from "@/assets/IMG-20251101-WA0071.jpg";
import img72 from "@/assets/IMG-20251101-WA0072.jpg";
import img73 from "@/assets/IMG-20251101-WA0073.jpg";
import img74 from "@/assets/IMG-20251101-WA0074.jpg";
import img75 from "@/assets/IMG-20251101-WA0075.jpg";
import img76 from "@/assets/IMG-20251101-WA0076.jpg";
import img77 from "@/assets/IMG-20251101-WA0077.jpg";
import vml4634 from "@/assets/VML_4634.jpg";
import vml4677 from "@/assets/VML_4677..jpg";
import vml4686 from "@/assets/VML_4686.jpg";
import vml4698 from "@/assets/VML_4698.jpg";
import vml4747 from "@/assets/VML_4747.jpg";
import vml4764 from "@/assets/VML_4764.jpg";
import whatsapp1 from "@/assets/WhatsApp Image 2025-11-01 at 00.16.45_635edabf.jpg";
import whatsapp2 from "@/assets/WhatsApp Image 2025-11-01 at 00.16.45_74645be7.jpg";
import whatsapp3 from "@/assets/WhatsApp Image 2025-11-01 at 00.16.46_af85f3bd.jpg";
import whatsapp4 from "@/assets/WhatsApp Image 2025-11-01 at 00.24.59_f88fa489.jpg";
import whatsapp5 from "@/assets/WhatsApp Image 2025-11-01 at 00.25.00_e2f0ff27.jpg";

interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  filename: string;
}

// Auto-segregation function based on filename patterns
const categorizeImage = (filename: string, title: string): string => {
  const lowerFilename = filename.toLowerCase();
  const lowerTitle = title.toLowerCase();
  
  // Bridal indicators
  if (
    lowerFilename.includes('vml') ||
    lowerFilename.includes('wa0001') ||
    lowerFilename.includes('wa0002') ||
    lowerFilename.includes('wa0003') ||
    lowerFilename.includes('wa0004') ||
    lowerFilename.includes('wa0005') ||
    lowerFilename.includes('wa0007') ||
    lowerFilename.includes('wa0008') ||
    lowerFilename.includes('wa0009') ||
    lowerFilename.includes('wa0013') ||
    lowerFilename.includes('wa0014') ||
    lowerFilename.includes('wa0015') ||
    lowerFilename.includes('wa0016') ||
    lowerFilename.includes('wa0017') ||
    lowerTitle.includes('bridal') ||
    lowerTitle.includes('wedding')
  ) {
    return "bridal";
  }
  
  // Party indicators
  if (
    lowerFilename.includes('wa0039') ||
    lowerFilename.includes('wa0040') ||
    lowerFilename.includes('wa0042') ||
    lowerFilename.includes('wa0043') ||
    lowerFilename.includes('wa0048') ||
    lowerFilename.includes('wa0049') ||
    lowerFilename.includes('wa0050') ||
    lowerFilename.includes('wa0051') ||
    lowerFilename.includes('wa0052') ||
    lowerFilename.includes('wa0053') ||
    lowerFilename.includes('wa0071') ||
    lowerFilename.includes('wa0072') ||
    lowerFilename.includes('wa0073') ||
    lowerFilename.includes('wa0074') ||
    lowerFilename.includes('wa0075') ||
    lowerFilename.includes('wa0076') ||
    lowerFilename.includes('wa0077') ||
    lowerFilename.includes('whatsapp') ||
    lowerTitle.includes('party') ||
    lowerTitle.includes('event')
  ) {
    return "party";
  }
  
  // Hair styling indicators
  if (
    lowerFilename.includes('wa0045') ||
    lowerFilename.includes('wa0046') ||
    lowerFilename.includes('wa0047') ||
    lowerFilename.includes('wa0054') ||
    lowerFilename.includes('wa0055') ||
    lowerFilename.includes('wa0056') ||
    lowerFilename.includes('wa0057') ||
    lowerTitle.includes('hair') ||
    lowerTitle.includes('styling')
  ) {
    return "hair";
  }
  
  // Skincare indicators
  if (
    lowerFilename.includes('wa0058') ||
    lowerFilename.includes('wa0059') ||
    lowerFilename.includes('wa0060') ||
    lowerFilename.includes('wa0061') ||
    lowerFilename.includes('wa0062') ||
    lowerFilename.includes('wa0063') ||
    lowerTitle.includes('facial') ||
    lowerTitle.includes('skin') ||
    lowerTitle.includes('treatment')
  ) {
    return "skincare";
  }
  
  // Before & After indicators
  if (
    lowerFilename.includes('wa0064') ||
    lowerFilename.includes('wa0065') ||
    lowerFilename.includes('wa0066') ||
    lowerFilename.includes('wa0067') ||
    lowerFilename.includes('wa0068') ||
    lowerFilename.includes('wa0069') ||
    lowerFilename.includes('wa0070') ||
    lowerTitle.includes('before') ||
    lowerTitle.includes('after') ||
    lowerTitle.includes('transformation')
  ) {
    return "before-after";
  }
  
  // Default to party for unknown
  return "party";
};

// Create portfolio items with auto-categorization
const createPortfolioItem = (
  id: string,
  image: string,
  title: string,
  filename: string
): PortfolioItem => {
  return {
    id,
    image,
    title,
    category: categorizeImage(filename, title),
    filename,
  };
};

// Portfolio items with auto-segregation
const portfolioItems: PortfolioItem[] = [
  createPortfolioItem("1", img1, "Bridal Makeup Look 1", "IMG-20251101-WA0001.jpg"),
  createPortfolioItem("2", img2, "Bridal Makeup Look 2", "IMG-20251101-WA0002.jpg"),
  createPortfolioItem("3", img3, "Bridal Makeup Look 3", "IMG-20251101-WA0003.jpg"),
  createPortfolioItem("4", img4, "Bridal Makeup Look 4", "IMG-20251101-WA0004.jpg"),
  createPortfolioItem("5", img5, "Bridal Makeup Look 5", "IMG-20251101-WA0005.jpg"),
  createPortfolioItem("6", img7, "Bridal Makeup Look 6", "IMG-20251101-WA0007.jpg"),
  createPortfolioItem("7", img8, "Bridal Makeup Look 7", "IMG-20251101-WA0008.jpg"),
  createPortfolioItem("8", img9, "Bridal Makeup Look 8", "IMG-20251101-WA0009.jpg"),
  createPortfolioItem("9", img13, "Bridal Makeup Look 9", "IMG-20251101-WA0013.jpg"),
  createPortfolioItem("10", img14, "Bridal Makeup Look 10", "IMG-20251101-WA0014.jpg"),
  createPortfolioItem("11", img15, "Bridal Makeup Look 11", "IMG-20251101-WA0015.jpg"),
  createPortfolioItem("12", img16, "Bridal Makeup Look 12", "IMG-20251101-WA0016.jpg"),
  createPortfolioItem("13", img17, "Bridal Makeup Look 13", "IMG-20251101-WA0017.jpg"),
  createPortfolioItem("14", vml4634, "Bridal Makeup Look 14", "VML_4634.jpg"),
  createPortfolioItem("15", vml4677, "Bridal Makeup Look 15", "VML_4677..jpg"),
  createPortfolioItem("16", vml4686, "Bridal Makeup Look 16", "VML_4686.jpg"),
  createPortfolioItem("17", vml4698, "Bridal Makeup Look 17", "VML_4698.jpg"),
  createPortfolioItem("18", vml4747, "Bridal Makeup Look 18", "VML_4747.jpg"),
  createPortfolioItem("19", vml4764, "Bridal Makeup Look 19", "VML_4764.jpg"),
  
  createPortfolioItem("20", img39, "Party Makeup Look 1", "IMG-20251101-WA0039.jpg"),
  createPortfolioItem("21", img40, "Party Makeup Look 2", "IMG-20251101-WA0040.jpg"),
  createPortfolioItem("22", img42, "Party Makeup Look 3", "IMG-20251101-WA0042.jpg"),
  createPortfolioItem("23", img43, "Party Makeup Look 4", "IMG-20251101-WA0043.jpg"),
  createPortfolioItem("24", img48, "Party Makeup Look 5", "IMG-20251101-WA0048.jpg"),
  createPortfolioItem("25", img49, "Party Makeup Look 6", "IMG-20251101-WA0049.jpg"),
  createPortfolioItem("26", img50, "Party Makeup Look 7", "IMG-20251101-WA0050.jpg"),
  createPortfolioItem("27", img51, "Party Makeup Look 8", "IMG-20251101-WA0051.jpg"),
  createPortfolioItem("28", img52, "Party Makeup Look 9", "IMG-20251101-WA0052.jpg"),
  createPortfolioItem("29", img53, "Party Makeup Look 10", "IMG-20251101-WA0053.jpg"),
  
  createPortfolioItem("30", img45, "Hair Styling Transformation 1", "IMG-20251101-WA0045.jpg"),
  createPortfolioItem("31", img46, "Hair Styling Transformation 2", "IMG-20251101-WA0046.jpg"),
  createPortfolioItem("32", img47, "Hair Styling Transformation 3", "IMG-20251101-WA0047.jpg"),
  createPortfolioItem("33", img54, "Hair Styling Transformation 4", "IMG-20251101-WA0054.jpg"),
  createPortfolioItem("34", img55, "Hair Styling Transformation 5", "IMG-20251101-WA0055.jpg"),
  createPortfolioItem("35", img56, "Hair Styling Transformation 6", "IMG-20251101-WA0056.jpg"),
  createPortfolioItem("36", img57, "Hair Styling Transformation 7", "IMG-20251101-WA0057.jpg"),
  
  createPortfolioItem("37", img58, "Facial Treatment 1", "IMG-20251101-WA0058.jpg"),
  createPortfolioItem("38", img59, "Facial Treatment 2", "IMG-20251101-WA0059.jpg"),
  createPortfolioItem("39", img60, "Skin Care Result 1", "IMG-20251101-WA0060.jpg"),
  createPortfolioItem("40", img61, "Skin Care Result 2", "IMG-20251101-WA0061.jpg"),
  createPortfolioItem("41", img62, "Facial Treatment 3", "IMG-20251101-WA0062.jpg"),
  createPortfolioItem("42", img63, "Skin Care Result 3", "IMG-20251101-WA0063.jpg"),
  
  createPortfolioItem("43", img64, "Before & After - Makeup", "IMG-20251101-WA0064.jpg"),
  createPortfolioItem("44", img65, "Before & After - Bridal", "IMG-20251101-WA0065.jpg"),
  createPortfolioItem("45", img66, "Before & After - Party", "IMG-20251101-WA0066.jpg"),
  createPortfolioItem("46", img67, "Before & After - Hair", "IMG-20251101-WA0067.jpg"),
  createPortfolioItem("47", img68, "Before & After - Complete", "IMG-20251101-WA0068.jpg"),
  createPortfolioItem("48", img69, "Transformation Showcase 1", "IMG-20251101-WA0069.jpg"),
  createPortfolioItem("49", img70, "Transformation Showcase 2", "IMG-20251101-WA0070.jpg"),
  
  createPortfolioItem("50", img71, "Makeup Artistry 1", "IMG-20251101-WA0071.jpg"),
  createPortfolioItem("51", img72, "Makeup Artistry 2", "IMG-20251101-WA0072.jpg"),
  createPortfolioItem("52", img73, "Makeup Artistry 3", "IMG-20251101-WA0073.jpg"),
  createPortfolioItem("53", img74, "Makeup Artistry 4", "IMG-20251101-WA0074.jpg"),
  createPortfolioItem("54", img75, "Makeup Artistry 5", "IMG-20251101-WA0075.jpg"),
  createPortfolioItem("55", img76, "Makeup Artistry 6", "IMG-20251101-WA0076.jpg"),
  createPortfolioItem("56", img77, "Makeup Artistry 7", "IMG-20251101-WA0077.jpg"),
  createPortfolioItem("57", whatsapp1, "Special Event Makeup 1", "WhatsApp Image 2025-11-01 at 00.16.45_635edabf.jpg"),
  createPortfolioItem("58", whatsapp2, "Special Event Makeup 2", "WhatsApp Image 2025-11-01 at 00.16.45_74645be7.jpg"),
  createPortfolioItem("59", whatsapp3, "Special Event Makeup 3", "WhatsApp Image 2025-11-01 at 00.16.46_af85f3bd.jpg"),
  createPortfolioItem("60", whatsapp4, "Professional Makeup 1", "WhatsApp Image 2025-11-01 at 00.24.59_f88fa489.jpg"),
  createPortfolioItem("61", whatsapp5, "Professional Makeup 2", "WhatsApp Image 2025-11-01 at 00.25.00_e2f0ff27.jpg"),
];

const categories = [
  { id: "all", label: "All" },
  { id: "bridal", label: "Bridal Makeup" },
  { id: "party", label: "Party Makeup" },
  { id: "hair", label: "Hair Styling" },
  { id: "skincare", label: "Facials & Skin Care" },
  { id: "before-after", label: "Before & After" },
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  // Get unique categories for dynamic buttons
  const uniqueCategories = Array.from(
    new Set(portfolioItems.map((item) => item.category))
  ).map((cat) => categories.find((c) => c.id === cat) || { id: cat, label: cat });

  return (
    <section id="portfolio" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our stunning transformations and creative makeup artistry
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#FF8A65] text-white shadow-lg hover:bg-[#FF7043]"
                    : "bg-white text-[#3D2B1F] border-2 border-[#FF8A65]/30 hover:bg-[#FF8A65]/10 hover:border-[#FF8A65]"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Masonry Portfolio Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative mb-4 md:mb-6 break-inside-avoid overflow-hidden rounded-lg cursor-pointer hover-popup animate-fade-in"
              onClick={() => setLightboxImage(item)}
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                />
                {/* Peach overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/90 via-[#FF8A65]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <div className="text-center">
                      <span className="inline-block px-4 py-2 mb-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold uppercase tracking-wide">
                        {categories.find((c) => c.id === item.category)?.label || item.category}
                      </span>
                      <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                        {item.title}
                      </h3>
                      <span className="text-white/90 text-sm font-medium inline-flex items-center gap-2">
                        View
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                {/* Category badge - always visible */}
                <div className="absolute top-3 left-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <span className="inline-block px-3 py-1 bg-[#FF8A65]/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold uppercase tracking-wide shadow-lg">
                    {categories.find((c) => c.id === item.category)?.label || item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in-scale"
            onClick={() => setLightboxImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-6xl w-full">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-2xl font-semibold">
                  {lightboxImage.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;

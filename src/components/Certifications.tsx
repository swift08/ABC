import { useState } from "react";
import { Award, X, Palette, Scissors, TrendingUp, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

// Import certificate images
import jasmineMakeupDiploma from "@/assets/jasmine makeup academy.jpg";
import advanceMakeupCourse from "@/assets/advance makeup course.jpg";
import airbrushMakeup from "@/assets/alippo air brush makeup.jpg";
import internationalMakeup from "@/assets/alippo international makeup.jpg";
import internationalMakeupB2 from "@/assets/international makeup b2.jpg";
import gloryKeithMakeover from "@/assets/glory keith makeover.jpg";
import lakshmiShettyMasterClass from "@/assets/lakshmi shetty hair and makeup 1 day master class.jpg";
import sareeDrapingWorkshop from "@/assets/Association of Women Entrepreneurs of Mysore (Vidya Naveen)saree draping.jpg";
import advancedHairstyle from "@/assets/PYLPETL.jpg";
import businessMastery from "@/assets/business tycoon academy.jpg";
import veniBroochWorkshop from "@/assets/sai durga floral arts.jpg";
import iso9001 from "@/assets/iso.png";

interface Certification {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface CertificationSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  certifications: Certification[];
}

const certificationSections: CertificationSection[] = [
  {
    id: "makeup",
    title: "Professional Makeup & Beauty Certificates",
    icon: <Palette className="w-6 h-6" />,
    certifications: [
      {
        id: "1",
        title: "Professional Makeup Artist Diploma",
        description: "Diploma earned in a comprehensive professional makeup artist course in 2022.",
        image: jasmineMakeupDiploma,
      },
      {
        id: "2",
        title: "Advanced Makeup Course Completion",
        description: "Successful completion of an advanced makeup course on 28-09-2023.",
        image: advanceMakeupCourse,
      },
      {
        id: "3",
        title: "Airbrush Makeup Looks Course",
        description: "Completed a 5-day online course specializing in Airbrush Makeup Looks.",
        image: airbrushMakeup,
      },
      {
        id: "4",
        title: "International Makeup Course Completion",
        description: "Completion of a 5-day short online course focusing on International Makeup.",
        image: internationalMakeup,
      },
      {
        id: "5",
        title: "International Makeup B2 Course Completion",
        description: "Successful completion of a 5-day online course in International Makeup B2.",
        image: internationalMakeupB2,
      },
      {
        id: "6",
        title: "Glory Keith Makeover Master Class",
        description: "Completed a one-day offline master class focused on professional makeovers.",
        image: gloryKeithMakeover,
      },
      {
        id: "7",
        title: "Lakshmi Shetty Makeup Master Class",
        description: "Attended a 1-day master class focusing on hair and makeup techniques.",
        image: lakshmiShettyMasterClass,
      },
    ],
  },
  {
    id: "hairstyle",
    title: "Hairstyle & Saree Draping Expertise",
    icon: <Scissors className="w-6 h-6" />,
    certifications: [
      {
        id: "8",
        title: "Saree Draping, Hair Style & Floral Art Workshop",
        description: "Successfully completed a one-day look & learn workshop on saree draping, hair styling, and floral art.",
        image: sareeDrapingWorkshop,
      },
      {
        id: "9",
        title: "Advanced Hairstyle Online Class",
        description: "Completed a 3-day online class specializing in advanced hairstyle techniques.",
        image: advancedHairstyle,
      },
    ],
  },
  {
    id: "business",
    title: "Business & Entrepreneurship",
    icon: <TrendingUp className="w-6 h-6" />,
    certifications: [
      {
        id: "10",
        title: "Business Mastery Certification",
        description: "Awarded for completing a transformative year of Business Mastery with a focus on vision, strategy, and progressive growth.",
        image: businessMastery,
      },
      {
        id: "12",
        title: "ISO 9001:2015 Quality Management System",
        description: "Certified for Quality Management System ISO 9001:2015. Scope: Providing services of Salon & Makeup Studio Training. Certificate Number: QMS/230620/5960. Valid from 15th May 2025 to 14th May 2028.",
        image: iso9001,
      },
    ],
  },
  {
    id: "traditional",
    title: "Traditional Artistry",
    icon: <Sparkles className="w-6 h-6" />,
    certifications: [
      {
        id: "11",
        title: "Veni & Brooch Making Floral Workshop",
        description: "Certification for successfully completing a dedicated floral art workshop focused on hair accessories (Sai Durga Floral Arts).",
        image: veniBroochWorkshop,
      },
    ],
  },
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<{ cert: Certification; sectionTitle: string } | null>(null);

  return (
    <section id="certifications" className="py-10 md:py-12 bg-background animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & Training
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professionally trained and certified in latest makeup techniques
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {certificationSections.map((section) => (
            <div key={section.id} className="animate-fade-in">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="p-2 bg-[#FF8A65]/10 rounded-lg text-[#FF8A65]">
                  {section.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#3D2B1F]">
                  {section.title}
                </h3>
              </div>

              {/* Certifications Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {section.certifications.map((cert) => (
                  <Card
                    key={cert.id}
                    className="overflow-hidden cursor-pointer hover-popup bg-card border-border group"
                    onClick={() => setSelectedCert({ cert, sectionTitle: section.title })}
                  >
                    <div className="aspect-video relative overflow-hidden bg-gray-100">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 gpu-accelerated"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                      <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm p-2 rounded-full">
                        <Award className="w-5 h-5 text-foreground" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-[#3D2B1F]">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Detail Modal */}
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in-scale"
            onClick={() => setSelectedCert(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
              onClick={() => setSelectedCert(null)}
              aria-label="Close modal"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-4xl w-full bg-card rounded-lg overflow-hidden">
              <div className="bg-gray-100 p-4">
                <img
                  src={selectedCert.cert.image}
                  alt={selectedCert.cert.title}
                  className="w-full h-auto max-h-[600px] object-contain mx-auto rounded-lg"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#FF8A65] mb-2 font-medium">
                      {selectedCert.sectionTitle}
                    </p>
                    <h3 className="text-2xl font-bold mb-3 text-[#3D2B1F]">
                      {selectedCert.cert.title}
                    </h3>
                    <p className="text-base text-[#3D2B1F]/80 leading-relaxed">
                      {selectedCert.cert.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;

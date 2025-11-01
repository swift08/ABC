import { useState } from "react";
import { Award, X } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Certification {
  id: string;
  title: string;
  authority: string;
  date: string;
  image: string;
}

const certifications: Certification[] = [
  {
    id: "1",
    title: "Professional Makeup Artist Certification",
    authority: "International Makeup Academy",
    date: "2020",
    image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&h=400&fit=crop",
  },
  {
    id: "2",
    title: "Advanced Bridal Makeup Course",
    authority: "Beauty & Wellness Institute",
    date: "2021",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
  },
  {
    id: "3",
    title: "Airbrush Makeup Specialist",
    authority: "Temptu Airbrush Academy",
    date: "2021",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop",
  },
  {
    id: "4",
    title: "Hair Styling & Updo Techniques",
    authority: "Professional Hair Academy",
    date: "2022",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop",
  },
  {
    id: "5",
    title: "Fashion & Editorial Makeup",
    authority: "Fashion Makeup Institute",
    date: "2022",
    image: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?w=600&h=400&fit=crop",
  },
  {
    id: "6",
    title: "Skin Care & Beauty Therapy",
    authority: "CIDESCO International",
    date: "2023",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop",
  },
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-16 md:py-20 bg-background animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & Training
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professionally trained and certified in latest makeup techniques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {certifications.map((cert) => (
            <Card
              key={cert.id}
              className="overflow-hidden cursor-pointer hover-popup bg-card border-border group"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm p-2 rounded-full">
                  <Award className="w-5 h-5 text-foreground" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">
                  {cert.authority}
                </p>
                <p className="text-xs text-muted-foreground">{cert.date}</p>
              </div>
            </Card>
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
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      {selectedCert.title}
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      {selectedCert.authority}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Certified: {selectedCert.date}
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

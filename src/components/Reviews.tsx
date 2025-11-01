import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Review {
  id: string;
  name: string;
  image: string;
  rating: number;
  text: string;
  service: string;
}

const reviews: Review[] = [
  {
    id: "1",
    name: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    rating: 5,
    text: "Naidile made my wedding day absolutely perfect! The makeup lasted all day and I felt like a princess. Highly recommended!",
    service: "Bridal Makeup",
  },
  {
    id: "2",
    name: "Ananya Reddy",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    rating: 5,
    text: "Amazing service and attention to detail. The team understood exactly what I wanted and delivered beyond expectations.",
    service: "Party Makeup",
  },
  {
    id: "3",
    name: "Sneha Patel",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
    rating: 5,
    text: "Professional, friendly, and incredibly talented. The airbrush makeup was flawless and looked natural in all my photos.",
    service: "Airbrush Makeup",
  },
  {
    id: "4",
    name: "Kavya Menon",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop",
    rating: 5,
    text: "Best makeup experience ever! The trial session helped me finalize my look, and on my wedding day everything was perfect.",
    service: "Bridal Makeup",
  },
  {
    id: "5",
    name: "Divya Kumar",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
    rating: 5,
    text: "Naidile's attention to detail is incredible. She made sure I was comfortable throughout and the result was stunning!",
    service: "Party Makeup",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextReview = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerView >= reviews.length ? 0 : prev + 1
    );
  };

  const prevReview = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? reviews.length - itemsPerView : prev - 1
    );
  };

  const visibleReviews = reviews.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section id="reviews" className="py-16 md:py-20 bg-secondary animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client Reviews
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear what our clients have to say about their experience
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
            {visibleReviews.map((review) => (
              <Card
                key={review.id}
                className="p-6 bg-card border-border animate-fade-in"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover gpu-accelerated"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {review.service}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                <p className="text-[#3D2B1F] leading-relaxed text-sm md:text-base">
                  "{review.text}"
                </p>
              </Card>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevReview}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextReview}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index >= currentIndex && index < currentIndex + itemsPerView
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

import { useState, useEffect, useRef } from "react";
import { Star, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  service?: string;
  timeAgo: string;
  isLocalGuide?: boolean;
}

const reviews: Review[] = [
  {
    id: "1",
    name: "Sannidhi",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Absolutely loved my experience here! From the relaxing facial and head massage to the perfect haircut, everything was top-notch. I also booked my bridal makeup and it was the best decision — flawless, long-lasting, and full of compliments! Highly recommend for all beauty needs.",
  },
  {
    id: "2",
    name: "Sonakshi Bajaj",
    rating: 5,
    timeAgo: "4 months ago",
    text: "I recently visited Naidile Makeup Studio for a haircut, and I was impressed with the service. The technician was skilled and attentive, and the ambiance was clean and relaxing. The staff were friendly and helpful. Makeup artist was talented and used high-quality products. Highly recommended for professional makeup services. Five stars!",
  },
  {
    id: "3",
    name: "Apsara Appi",
    rating: 5,
    timeAgo: "5 months ago",
    text: "I had such an amazing experience with Naidile Makeup Studio! Everything felt so easy and comfortable. The makeup turned out absolutely flawless — exactly how I imagined it. I felt confident and special the whole time. Huge thanks to the artist for being so sweet and professional. I'd definitely love to work with her again for future events!",
  },
  {
    id: "4",
    name: "Spandana KS",
    rating: 5,
    timeAgo: "2 months ago",
    service: "Makeup Services, Hairstyling",
    isLocalGuide: true,
    text: "Amazing makeover for my Seemantha! Naidile Makeup Studio did an incredible job — I looked absolutely stunning. Highly recommend for any occasion! So talented!",
  },
  {
    id: "5",
    name: "Shruthi Sagar",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Excellent, neat, and fast makeup done by MUA Sindhu! Me and my daughter got dressed up for a birthday party — her work was awesome and came out exactly how we expected. I'll happily recommend MUA Sindhu for any occasion. Thank you Sindhu!",
  },
  {
    id: "6",
    name: "Shifa Khan",
    rating: 5,
    timeAgo: "5 months ago",
    text: "Sindhu Shetty, thank you so much for the amazing hair and makeup you did for me, my girls, and my mum! They absolutely loved their ethnic makeover. I truly appreciate the hygiene, quality products, and professional care. Highly recommend this place!",
  },
  {
    id: "7",
    name: "Abhigna Mudgal",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Amazing experience! The makeup was flawless and lasted all day — perfect for bridal makeup. They understood exactly what I wanted. Very professional and hygienic setup. Loved the final look! Highly recommend this studio.",
  },
  {
    id: "8",
    name: "Triveni Kiran",
    rating: 5,
    timeAgo: "11 months ago",
    service: "Haircut, Manicure, Bridal services",
    text: "Naidile makeup studio is one such studio which has a calming atmosphere, and everyone is so friendly. It's clear that customer satisfaction is a top priority here. They use top-quality products that last all day. Whether it's for a special occasion or just to feel pampered, this studio never disappoints. They know how to create both bold and natural looks, which makes them my go-to for every occasion. The makeup artists take the time to understand exactly what I want, and they make sure to personalize the look to my preferences. I appreciate how they listen and make me feel valued.",
  },
  {
    id: "9",
    name: "Chesanth Chinnappa",
    rating: 5,
    timeAgo: "11 months ago",
    text: "I had an incredible experience at Naidile Makeup Studio and Beauty Salon From the moment I walked in, the atmosphere was welcoming and relaxing. The staff was professional and attentive, and my makeup artist truly understood my vision. The makeup application was flawless—natural yet stunning—and it lasted all day. The products used were high quality, and I could tell the artist took great care with every detail. The salon itself is beautiful, with a calming vibe that made the experience even more enjoyable. I left feeling confident and gorgeous. I highly recommend Naidile Makeup Studio and Beauty Salon and will definitely return!",
  },
];

const getInitials = (name: string): string => {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const getAvatarColor = (name: string): string => {
  const colors = [
    "from-[#FF8A65] to-[#FF7043]",
    "from-[#D4A574] to-[#C9A882]",
    "from-[#FFB08A] to-[#FF9A7A]",
    "from-[#C9A882] to-[#B8A082]",
    "from-[#FF7043] to-[#FF5722]",
    "from-[#E8C5A0] to-[#D4B896]",
    "from-[#FF9A7A] to-[#FF8A65]",
    "from-[#B8A082] to-[#A89272]",
    "from-[#FFB08A] to-[#FF9A7A]",
  ];
  const index = name.length % colors.length;
  return colors[index];
};

const Reviews = () => {
  const [visibleReviews, setVisibleReviews] = useState<Set<string>>(new Set());
  const reviewRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    reviews.forEach((review) => {
      const element = reviewRefs.current[review.id];
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleReviews((prev) => new Set(prev).add(review.id));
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
    <section id="reviews" className="py-10 md:py-12 bg-gradient-to-b from-background via-secondary/20 to-background animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#3D2B1F] via-[#8B6F47] to-[#3D2B1F] bg-clip-text text-transparent">
            Client Reviews
          </h2>
          <p className="text-lg text-[#3D2B1F]/80 max-w-2xl mx-auto font-light italic">
            Your feedback inspires us — we listen, learn, and elevate every experience.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => {
            const isVisible = visibleReviews.has(review.id);
            const initials = getInitials(review.name);
            const avatarColor = getAvatarColor(review.name);

            return (
              <div
                key={review.id}
                ref={(el) => {
                  reviewRefs.current[review.id] = el;
                }}
                className={`transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="p-6 md:p-8 bg-white/80 backdrop-blur-sm border border-[#FF8A65]/10 hover:border-[#FF8A65]/30 hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                  {/* Profile Header */}
                  <div className="flex items-start gap-4 mb-5">
                    {/* Avatar */}
                    <div className={`relative flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span>{initials}</span>
                    </div>

                    {/* Name and Rating */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-[#3D2B1F] truncate">
                          {review.name}
                        </h3>
                        {review.isLocalGuide && (
                          <span className="px-2 py-0.5 text-xs font-semibold bg-gradient-to-r from-[#FF8A65] to-[#FF7043] text-white rounded-full">
                            Local Guide
                          </span>
                        )}
                      </div>
                      
                      {/* Star Rating */}
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#FF8A65] text-[#FF8A65]"
                          />
                        ))}
                      </div>
                      
                      {/* Time and Service */}
                      <div className="flex items-center gap-2 text-xs text-[#3D2B1F]/60">
                        <span>{review.timeAgo}</span>
                        {review.service && (
                          <>
                            <span>•</span>
                            <span className="truncate">{review.service}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <div className="flex-1">
                    <p className="text-[#3D2B1F] leading-relaxed text-sm md:text-base italic">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Decorative Element */}
                  <div className="mt-4 pt-4 border-t border-[#FF8A65]/10">
                    <MessageCircle className="w-5 h-5 text-[#FF8A65]/30 group-hover:text-[#FF8A65]/50 transition-colors duration-300" />
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

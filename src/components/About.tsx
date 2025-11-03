import { Heart, Users, Award, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import ownerPhoto from "@/assets/owner_photo.jpg";
import logo from "@/assets/just logo.png";
import iso9001 from "@/assets/iso.png";

const About = () => {
  const stats = [
    { icon: <Users className="w-6 h-6" />, value: "500+", label: "Happy Clients" },
    { icon: <Heart className="w-6 h-6" />, value: "200+", label: "Bridal Makeovers" },
    { icon: <Award className="w-6 h-6" />, value: "11+", label: "Certifications" },
    { icon: <Sparkles className="w-6 h-6" />, value: "5+", label: "Years Experience" },
  ];

  return (
    <section id="about" className="py-10 md:py-12 bg-secondary animate-fade-in">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know the artist behind the beauty
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-start max-w-5xl mx-auto">
          {/* Image Side with animated highlight */}
          <div className="flex flex-col gap-6">
            {/* Owner Photo */}
            <div className="relative group">
              {/* Animated highlight ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8A65]/20 to-[#FF7043]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                  src={ownerPhoto}
                  alt="Sindhu Shetty - Owner & Makeup Artist"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                />
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Floating stats badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#FF8A65] p-6 rounded-2xl shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                <p className="text-3xl font-bold text-white">5+</p>
                <p className="text-sm font-medium text-white">Years of Excellence</p>
              </div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </div>
            </div>

            {/* Logo Image Below Owner Photo */}
            <div className="relative group">
              {/* Animated highlight ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8A65]/20 to-[#FF7043]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-sm flex items-center justify-center p-8">
                <img
                  src={logo}
                  alt="Naidile Makeup Studio Logo"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 gpu-accelerated animate-breathe"
                  loading="lazy"
                  decoding="async"
                />
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </div>
            </div>

            {/* ISO 9001:2015 Certification Below Logo */}
            <div className="relative group">
              {/* Animated highlight ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8A65]/20 to-[#FF7043]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-sm flex items-center justify-center p-6">
                <img
                  src={iso9001}
                  alt="ISO 9001:2015 Quality Management System Certification"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                />
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Sindhu Shetty
            </h2>
            <div className="space-y-4 text-[#3D2B1F] leading-relaxed text-base md:text-lg">
              <p>
                Welcome to Naidile Makeup Studio, where beauty meets artistry. With over 5 years of experience in the beauty industry, we specialize in creating stunning bridal looks and glamorous makeup for all occasions.
              </p>
              <p>
                Sindhu Shetty, the founder and lead makeup artist, is a certified professional makeup artist with extensive training in the latest techniques including airbrush makeup, HD makeup, waterproof makeup, international makeup, and editorial styling. Her passion for beauty and dedication to perfection has helped hundreds of clients look and feel their absolute best on their most important days.
              </p>
              <p>
                Starting from a vision to make every person feel beautiful and confident, Sindhu has built a reputation for excellence in bridal makeup, party makeup, hair styling, and skin care services. Her expertise extends beyond traditional makeup to include advanced treatments like hair straightening, smoothening, rebonding, nanoplastia, botox, and professional facial services.
              </p>
              <p>
                At Naidile Makeup Studio, we believe that every client is unique. We take the time to understand your style, preferences, and vision to create a look that's perfectly tailored to you. Using only premium, long-lasting products, we ensure you look flawless from the first click to the last dance. Our commitment to quality and customer satisfaction has made us one of the most trusted beauty studios in the region. We are proud to be ISO 9001:2015 certified, demonstrating our unwavering dedication to maintaining the highest standards in salon and makeup studio training services.
              </p>
              <p>
                <strong>What sets us apart is our exceptional flexibility and expertise across all kinds of makeup contexts.</strong> From traditional bridal looks to modern party makeup, from mythology makeup to creative Halloween transformations, from elegant evening looks to editorial fashion shoots, we excel in every style and context. Whether it's natural, glamorous, bold, or subtle, we adapt our techniques and artistry to perfectly match your vision and the occasion.
              </p>
              <p>
                Whether you're a bride preparing for your special day, attending a party, or simply want to pamper yourself with our home services, we're here to make you look and feel absolutely beautiful.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <Card key={index} className="p-4 bg-card border-border text-center">
                  <div className="text-primary mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

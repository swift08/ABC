import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Import video files
import storeVideo1 from "@/assets/store video 1.mp4";
import storeVideo2 from "@/assets/store video 2.mp4";

const StoreTour = () => {
  const [isMuted1, setIsMuted1] = useState(true);
  const [isMuted2, setIsMuted2] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Handle video mute/unmute with single active video
  const toggleMute1 = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef1.current) {
      const newMutedState = !isMuted1;
      videoRef1.current.muted = newMutedState;
      setIsMuted1(newMutedState);

      // If unmuting this video, mute the other one
      if (!newMutedState) {
        setActiveVideo(1);
        if (videoRef2.current) {
          videoRef2.current.muted = true;
          setIsMuted2(true);
        }
      } else {
        if (activeVideo === 1) setActiveVideo(null);
      }
    }
  };

  const toggleMute2 = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef2.current) {
      const newMutedState = !isMuted2;
      videoRef2.current.muted = newMutedState;
      setIsMuted2(newMutedState);

      // If unmuting this video, mute the other one
      if (!newMutedState) {
        setActiveVideo(2);
        if (videoRef1.current) {
          videoRef1.current.muted = true;
          setIsMuted1(true);
        }
      } else {
        if (activeVideo === 2) setActiveVideo(null);
      }
    }
  };

  // Click video to toggle sound
  const handleVideoClick1 = () => {
    if (videoRef1.current) {
      const newMutedState = !isMuted1;
      videoRef1.current.muted = newMutedState;
      setIsMuted1(newMutedState);

      if (!newMutedState) {
        setActiveVideo(1);
        if (videoRef2.current) {
          videoRef2.current.muted = true;
          setIsMuted2(true);
        }
      } else {
        if (activeVideo === 1) setActiveVideo(null);
      }
    }
  };

  const handleVideoClick2 = () => {
    if (videoRef2.current) {
      const newMutedState = !isMuted2;
      videoRef2.current.muted = newMutedState;
      setIsMuted2(newMutedState);

      if (!newMutedState) {
        setActiveVideo(2);
        if (videoRef1.current) {
          videoRef1.current.muted = true;
          setIsMuted1(true);
        }
      } else {
        if (activeVideo === 2) setActiveVideo(null);
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="store-tour"
      className="py-10 md:py-12 relative overflow-hidden animate-fade-in"
    >
      {/* Dynamic Background with Blurred Pattern */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFE6D8] via-[#FFD1B3] to-[#FFDBC5]" />
        
        {/* Abstract blur circles */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF8A65]/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF7043]/25 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#FFB08A]/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-[#FF9A7A]/25 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
        
        {/* Pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #3D2B1F 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        
        {/* Subtle shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>

      <div className="container mx-auto px-4 content-max-width relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-10 md:mb-12 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#3D2B1F]">
            Store Tour
          </h2>
          <p className="text-lg md:text-xl text-[#FF8A65] font-medium max-w-2xl mx-auto">
            A Glimpse Into Our Space of Beauty and Elegance
          </p>
        </div>

        {/* Videos Grid - Instagram Reels Format (9:16) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {/* Video 1 */}
          <div className="group relative">
            <div
              className="relative w-full mx-auto max-w-[280px] md:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/60 hover:border-[#FF8A65]/60 transition-all duration-300 gpu-accelerated cursor-pointer"
              onClick={handleVideoClick1}
            >
              {/* Subtle glow border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF8A65]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <video
                ref={videoRef1}
                src={storeVideo1}
                autoPlay
                muted={isMuted1}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 gpu-accelerated"
              />

              {/* Sound Toggle Icon - Bottom Right */}
              <button
                onClick={toggleMute1}
                className="absolute bottom-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-black/40 hover:bg-[#FF8A65]/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg z-10 group/icon"
                aria-label={isMuted1 ? "Unmute video" : "Mute video"}
              >
                {isMuted1 ? (
                  <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-white group-hover/icon:scale-110 transition-transform duration-300" />
                ) : (
                  <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white group-hover/icon:scale-110 transition-transform duration-300" />
                )}
              </button>
            </div>

            {/* Caption */}
            <div
              className={`mt-4 text-center transition-all duration-700 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-white font-semibold text-sm md:text-base leading-relaxed drop-shadow-lg hover:text-[#FFE6D8] transition-colors duration-300">
                Inside Our Makeup Studio — Where Beauty Comes Alive.
              </p>
            </div>
          </div>

          {/* Video 2 */}
          <div className="group relative">
            <div
              className="relative w-full mx-auto max-w-[280px] md:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/60 hover:border-[#FF8A65]/60 transition-all duration-300 gpu-accelerated cursor-pointer"
              onClick={handleVideoClick2}
            >
              {/* Subtle glow border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF8A65]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <video
                ref={videoRef2}
                src={storeVideo2}
                autoPlay
                muted={isMuted2}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 gpu-accelerated"
              />

              {/* Sound Toggle Icon - Bottom Right */}
              <button
                onClick={toggleMute2}
                className="absolute bottom-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-black/40 hover:bg-[#FF8A65]/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg z-10 group/icon"
                aria-label={isMuted2 ? "Unmute video" : "Mute video"}
              >
                {isMuted2 ? (
                  <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-white group-hover/icon:scale-110 transition-transform duration-300" />
                ) : (
                  <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white group-hover/icon:scale-110 transition-transform duration-300" />
                )}
              </button>
            </div>

            {/* Caption */}
            <div
              className={`mt-4 text-center transition-all duration-700 delay-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-white font-semibold text-sm md:text-base leading-relaxed drop-shadow-lg hover:text-[#FFE6D8] transition-colors duration-300">
                Every Corner Crafted for Perfection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreTour;


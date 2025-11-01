import { useEffect, useState } from "react";
import logo from "@/assets/just logo.png";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Minimum display time: 2.5 seconds, maximum: 3 seconds
    const minDisplayTime = 2500;
    const maxDisplayTime = 3000;
    const startTime = Date.now();

    const handleComplete = () => {
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, minDisplayTime - elapsed);

      setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          setIsVisible(false);
          onComplete();
        }, 800); // Wait for fade-out + slide animation
      }, remainingTime);
    };

    // Check if page is already loaded
    if (document.readyState === "complete") {
      handleComplete();
    } else {
      // Listen for load event
      window.addEventListener("load", handleComplete, { once: true });

      // Fallback: complete after max time
      setTimeout(handleComplete, maxDisplayTime);
    }

    return () => {
      window.removeEventListener("load", handleComplete);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-gradient-to-br from-[#FFE6D8]/60 via-[#FFDBC5]/55 to-[#FFD1B3]/60 backdrop-blur-sm flex items-center justify-center transition-all duration-[800ms] ease-in-out ${
        isExiting
          ? "opacity-0 -translate-y-full"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center justify-center gpu-accelerated">
        {/* Logo with Breathing Animation */}
        <div className="relative mb-7">
          <div className="absolute inset-0 -inset-4 rounded-full bg-[#FF8A65]/20 blur-2xl animate-pulse-slow gpu-accelerated" />
          <img
            src={logo}
            alt="Naidile Makeup Studio"
            className="relative w-36 h-36 md:w-48 md:h-48 object-contain animate-breathe gpu-accelerated drop-shadow-2xl z-10"
            loading="eager"
          />
        </div>

        {/* Brand Name */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3D2B1F] mb-2">
            Naidile Makeup Studio
          </h1>
        </div>

        {/* Equalizer-Style Loader - Five Vertical Bars */}
        <div className="flex items-end justify-center gap-2.5 md:gap-4 h-20 md:h-24">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="w-4 md:w-5 bg-gradient-to-t from-[#FF8A65] to-[#FF7043] rounded-full shadow-lg animate-equalizer-bar gpu-accelerated"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationDuration: "0.8s",
                height: `${30 + index * 5}%`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;


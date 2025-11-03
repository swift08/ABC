import { useEffect, useMemo, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import logo from "@/assets/just logo.png";
import ownerPhoto from "@/assets/academy owner photo.jpg";

type ImageItem = { id: string; src: string; title?: string };

const Academy = () => {
  // Vite requires literal patterns for import.meta.glob
  const honoringModules = useMemo(() => (
    import.meta.glob("/src/assets/Honoring Certified Artists/*.{jpg,jpeg,png,webp}", { eager: true }) as Record<string, { default: string }>
  ), []);
  const albumModules = useMemo(() => (
    import.meta.glob("/src/assets/academy/*.{jpg,jpeg,png,webp}", { eager: true }) as Record<string, { default: string }>
  ), []);

  const honoringImages: ImageItem[] = useMemo(() => (
    Object.entries(honoringModules).map(([_, mod], idx) => ({ id: `${idx}`, src: (mod as any).default || (mod as any) }))
  ), [honoringModules]);
  const albumImages: ImageItem[] = useMemo(() => (
    Object.entries(albumModules).map(([_, mod], idx) => ({ id: `${idx}`, src: (mod as any).default || (mod as any) }))
  ), [albumModules]);

  // Academy Albums videos
  const albumVideoModules = useMemo(() => (
    import.meta.glob("/src/assets/Academy Albums/*.mp4", { eager: true }) as Record<string, { default: string }>
  ), []);
  const albumVideoSrcs: string[] = useMemo(() => (
    Object.values(albumVideoModules).map((m: any) => m.default || m)
  ), [albumVideoModules]);
  const albumVideoRefs = useRef<HTMLVideoElement[]>([]);
  const [activeAlbumVideo, setActiveAlbumVideo] = useState<number | null>(null);
  useEffect(() => {
    albumVideoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      const isActive = activeAlbumVideo === idx;
      vid.muted = !isActive;
      if (isActive && vid.paused) {
        vid.play().catch(() => {});
      }
    });
  }, [activeAlbumVideo]);

  // Pick featured video (first mp4 in Honoring folder if present)
  const videoModules = useMemo(() => (
    import.meta.glob("/src/assets/Honoring Certified Artists/*.mp4", { eager: true }) as Record<string, { default: string }>
  ), []);
  const videoSrc = useMemo(() => {
    const first = Object.values(videoModules)[0] as any;
    return first ? (first.default || first) : undefined;
  }, [videoModules]);
  const honoringVideoRef = useRef<HTMLVideoElement | null>(null);
  const [honoringMuted, setHonoringMuted] = useState(true);

  const testimonialVideoRef = useRef<HTMLVideoElement | null>(null);
  const [testimonialMuted, setTestimonialMuted] = useState(true);

  const toggleHonoringMute = () => {
    const current = honoringVideoRef.current;
    if (!current) return;
    const nextMuted = !current.muted;
    current.muted = nextMuted;
    setHonoringMuted(nextMuted);
    // Mute the other video when unmuting this one
    if (!nextMuted && testimonialVideoRef.current) {
      testimonialVideoRef.current.muted = true;
      setTestimonialMuted(true);
    }
    if (current.paused) current.play().catch(() => {});
  };

  const toggleTestimonialMute = () => {
    const current = testimonialVideoRef.current;
    if (!current) return;
    const nextMuted = !current.muted;
    current.muted = nextMuted;
    setTestimonialMuted(nextMuted);
    // Mute the other video when unmuting this one
    if (!nextMuted && honoringVideoRef.current) {
      honoringVideoRef.current.muted = true;
      setHonoringMuted(true);
    }
    if (current.paused) current.play().catch(() => {});
  };

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Ensure page loads from top when navigating to Academy
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const animatedClass = mounted ? "animate-fade-in" : "opacity-0";
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section id="academy-hero" className="pt-24 md:pt-28 pb-10 md:pb-12 bg-gradient-to-b from-[#FFF3EC] to-transparent">
        <div className="container mx-auto px-4 content-max-width">
          <div className={`relative overflow-hidden rounded-3xl p-8 md:p-12 bg-white/70 backdrop-blur-md border border-[#FF8A65]/20 shadow-xl ${animatedClass}`}>
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#FF8A65]/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#FFB08A]/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#3D2B1F] mb-4">
                  Welcome to Naidile Makeup Academy
                </h1>
                <p className="text-lg md:text-xl text-[#3D2B1F]/80 mb-6">
                  Elevating artistry through hands-on training, modern techniques, and guided mentorship. Learn Bridal, Fashion, HD and Airbrush makeup with a curriculum focused on real-world excellence.
                </p>
                <div className="flex gap-3">
                  <a href="https://wa.me/918095834320" target="_blank" rel="noreferrer">
                    <Button className="px-6 py-3 bg-[#FF8A65] hover:bg-[#FF7043] text-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 animate-breathe">
                      Enroll Now
                    </Button>
                  </a>
                  <a href="#courses">
                    <Button variant="outline" className="px-6 py-3 rounded-xl border-[#FF8A65]/40 hover:bg-[#FF8A65]/10 transition-all duration-300">
                      View Courses
                    </Button>
                  </a>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF8A65]/15 border border-[#FF8A65]/40 text-[#3D2B1F] shadow-sm">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#FF8A65] animate-pulse" />
                  <span className="font-semibold">Academy Timings:</span>
                  <span className="font-bold text-[#FF7043]">Mon - Fri: 11:00 AM – 3:00 PM</span>
                </div>
              </div>
              <div className="flex justify-center">
                <img src={logo} alt="Naidile Academy" className="w-56 h-56 md:w-64 md:h-64 object-contain animate-breathe" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Offerings Banner */}
      <section className="py-4">
        <div className="container mx-auto px-4 content-max-width">
          <div className="relative rounded-2xl p-4 md:p-5 overflow-hidden">
            <div className="absolute -inset-6 bg-gradient-to-tr from-[#FF8A65]/30 via-[#FFB08A]/20 to-transparent blur-3xl animate-pulse-slow" />
            <div className="relative rounded-2xl border border-[#FF8A65]/40 bg-white/80 backdrop-blur-md shadow-xl ring-1 ring-[#FF8A65]/20">
              <div className="p-4 md:p-6 flex items-center gap-3 md:gap-4">
                <span className="inline-flex items-center justify-center w-3 h-3 rounded-full bg-[#FF7043] shadow-[0_0_20px_6px_rgba(255,112,67,0.45)] animate-pulse" />
                <p className="text-sm md:text-base text-[#3D2B1F]">
                  <span className="font-extrabold text-[#FF7043]">Also Available:</span>
                  <span className="font-semibold"> Self Makeup Classes</span>,
                  <span className="font-semibold"> Hairstyle Classes</span>,
                  <span className="font-semibold"> Saree Draping Classes</span> —
                  <span className="font-bold"> Individual classes</span> offered in addition to the
                  <span className="font-bold"> Professional Makeup Artist Course</span>.
                </p>
              </div>
            </div>
          </div>
          {/* Weekend classes callout */}
          <div className="relative rounded-2xl p-4 md:p-5 overflow-hidden mt-3">
            <div className="absolute -inset-6 bg-gradient-to-tr from-[#FFB08A]/30 via-[#FFD1B3]/20 to-transparent blur-3xl animate-pulse-slow" />
            <div className="relative rounded-2xl border border-[#FF8A65]/40 bg-white/85 backdrop-blur-md shadow-xl ring-1 ring-[#FF8A65]/20">
              <div className="p-4 md:p-6 flex items-center gap-3 md:gap-4">
                <span className="inline-flex items-center justify-center w-3 h-3 rounded-full bg-[#FF8A65] shadow-[0_0_22px_8px_rgba(255,138,101,0.45)] animate-pulse" />
                <p className="text-sm md:text-base text-[#3D2B1F]">
                  <span className="font-extrabold text-[#FF7043]">Weekend Makeup Classes</span> also available.
                  <span className="font-semibold"> Private</span> and
                  <span className="font-semibold"> Individual</span> sessions can be scheduled to suit your timing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Academy */}
      <section id="about-academy" className="py-8 md:py-10">
        <div className="container mx-auto px-4 content-max-width">
          <div className={`grid lg:grid-cols-2 gap-8 md:gap-10 items-start ${animatedClass}`}>
            {/* Owner Photo with same animation style as main About page */}
            <div className="relative group">
              {/* Animated highlight ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8A65]/20 to-[#FF7043]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={ownerPhoto}
                  alt="Sindhu Shetty - Owner & Lead Trainer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 gpu-accelerated"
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

            {/* Content */}
            <div className="space-y-4 text-[#3D2B1F] leading-relaxed text-base md:text-lg">
              <h2 className="text-3xl md:text-4xl font-bold">About the Academy</h2>
              <p>
                At Naidile Makeup Academy, we help students build a strong foundation in both makeup and hairstyling, while gaining the confidence to work professionally in the beauty industry. Our training covers everything from basic techniques to advanced creative looks, so learners master both skill and artistry.
              </p>
              <p>
                All classes are taught by professional makeup and hair artists through step-by-step lessons, live demonstrations, hands-on practice, and guided feedback. Students are trained in a variety of styles including bridal, fashion, HD, and airbrush makeup, along with essential to advanced hairstyling techniques, helping them build a complete and polished professional portfolio.
              </p>
              <p>
                We also focus on in-depth product knowledge, hygiene standards, client communication, and on-set professionalism—ensuring every graduate is fully prepared to work in makeup studios, as freelancers, or on shoots and events with confidence, creativity, and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Offered */}
      <section id="courses" className="py-8 md:py-10 bg-secondary/40">
        <div className="container mx-auto px-4 content-max-width">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Courses Offered</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Bridal Makeup", desc: "Classic to contemporary bridal mastery." },
              { title: "Fashion Makeup", desc: "Editorial, runway-ready creative looks." },
              { title: "HD Makeup", desc: "Camera-perfect techniques and product theory." },
              { title: "Airbrush Makeup", desc: "Flawless finish with precision tools." },
              { title: "Basic to Advance Hairstyles", desc: "Foundations to advanced styling and finishing." },
              { title: "Saree Draping and Box Folding", desc: "Elegant drapes across regional styles and occasions,Crisp folds and presentation-ready garment prep." },
              { title: "Floral Art", desc: "Designing hair florals and adornments with finesse." },
            ].map((c) => (
              <Card key={c.title} className="p-5 bg-white border-[#FF8A65]/20 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <h3 className="font-semibold text-xl mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{c.desc}</p>
                <div className="flex gap-2">
                  <a href="https://wa.me/918095834320" target="_blank" rel="noreferrer">
                    <Button size="sm" className="bg-[#FF8A65] hover:bg-[#FF7043] text-white animate-breathe">Enroll Now</Button>
                  </a>
                  <a href="#contact">
                    <Button size="sm" variant="outline" className="hover:bg-[#FF8A65]/10">Know More</Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Honoring Certified Artists */}
      <section id="honoring" className="py-8 md:py-10">
        <div className="container mx-auto px-4 content-max-width">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Honoring Certified Artists</h2>
            <p className="text-[#3D2B1F]/80 max-w-3xl mx-auto">
              Celebrating the achievements of certified professionals who exemplify dedication, creativity, and mastery in makeup artistry.
            </p>
          </div>
          {/* Featured Video */}
          {videoSrc && (
            <div className="mx-auto mb-8 relative group animate-fade-in w-full max-w-sm md:max-w-md lg:max-w-lg">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#FF8A65]/40 via-[#FFB08A]/30 to-transparent blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow" />
              <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl border border-[#FF8A65]/30 ring-1 ring-[#FF8A65]/20">
                <div className="aspect-[9/16] w-full bg-black">
                  <video
                    ref={honoringVideoRef}
                    src={videoSrc}
                    className="w-full h-full object-cover object-center"
                    playsInline
                    muted={honoringMuted}
                    loop
                    autoPlay
                  />
                </div>
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={toggleHonoringMute}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-[#3D2B1F]/70 hover:bg-[#3D2B1F]/90 rounded-full backdrop-blur-md transition-colors shadow-md"
                    aria-label={honoringMuted ? "Unmute video" : "Mute video"}
                  >
                    {honoringMuted ? "Sound: Off" : "Sound: On"}
                  </button>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-0 group-hover:ring-4 ring-[#FF8A65]/40 transition-all duration-500" />
              </div>
            </div>
          )}

          {/* Image Grid - equal cards, show full image (object-contain) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {honoringImages.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxSrc(img.src)}
                className="group text-left"
              >
                <div className="relative overflow-hidden rounded-xl shadow-md transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-1">
                  <div className="absolute inset-0 rounded-xl ring-0 group-hover:ring-4 ring-[#FF8A65]/40 transition-all duration-300 pointer-events-none" />
                  <div className="w-full h-64 md:h-72 bg-white flex items-center justify-center">
                    <img
                      src={img.src}
                      alt="Certified Artist"
                      className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-[1.02] animate-fade-in"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </button>
            ))}
          </div>

          {/* Lightbox */}
          {lightboxSrc && (
            <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightboxSrc(null)}>
              <button
                className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
                onClick={() => setLightboxSrc(null)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
              <div className="max-w-5xl w-full">
                <img src={lightboxSrc} alt="Certified Artist" className="w-full h-auto max-h-[90vh] object-contain rounded-lg" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Albums / Gallery */}
      <section id="albums" className="py-8 md:py-10 bg-secondary/40">
        <div className="container mx-auto px-4 content-max-width">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Academy Albums</h2>
            <p className="text-[#3D2B1F]/80 max-w-3xl mx-auto">
              Glimpses from training days, final looks, and student work.
            </p>
          </div>

          {/* Video grid (3 per row) */}
          {albumVideoSrcs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
              {albumVideoSrcs.map((src, i) => {
                const isActive = activeAlbumVideo === i;
                return (
                  <div key={i} className="relative group rounded-2xl p-1 bg-gradient-to-tr from-[#FF8A65]/60 via-[#FFB08A]/40 to-transparent">
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-[#FF8A65]/30 ring-1 ring-[#FF8A65]/20">
                      <div className="aspect-[9/16] bg-black">
                      <video
                        ref={(el) => { if (el) albumVideoRefs.current[i] = el; }}
                        src={src}
                        className="w-full h-full object-cover"
                        playsInline
                        muted={!isActive}
                        loop
                        autoPlay
                      />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button
                        onClick={() => setActiveAlbumVideo(isActive ? null : i)}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-[#3D2B1F]/70 hover:bg-[#3D2B1F]/90 rounded-full backdrop-blur-md transition-colors shadow-md"
                        aria-label={isActive ? 'Mute video' : 'Unmute video'}
                      >
                        {isActive ? 'Sound: On' : 'Sound: Off'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {albumImages.length > 0 && (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {albumImages.map((img) => (
                <div key={img.id} className="mb-4 overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <img src={img.src} alt="Academy Album" className="w-full h-auto object-cover animate-fade-in" loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Student Testimonials */}
      <section id="testimonials" className="py-8 md:py-10">
        <div className="container mx-auto px-4 content-max-width">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Student Testimonials</h2>
          {(() => {
            const videoMods = import.meta.glob('/src/assets/testimonals/*.mp4', { eager: true }) as Record<string, { default: string }>;
            const firstVid = Object.values(videoMods)[0] as any;
            const testimonialSrc = firstVid ? (firstVid.default || firstVid) : undefined;
            return (
              <div className="grid md:grid-cols-2 gap-6 items-center">
                {/* Video left */}
                <div className="relative group">
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#FF8A65]/30 via-[#FFB08A]/20 to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FF8A65]/20">
                    <div className="aspect-[9/16] bg-black max-w-sm md:max-w-md mx-auto">
                      {testimonialSrc ? (
                        <video
                          ref={testimonialVideoRef}
                          src={testimonialSrc}
                          className="w-full h-full object-cover object-center"
                          playsInline
                          muted={testimonialMuted}
                          loop
                          autoPlay
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">Add videos to src/assets/testimonals</div>
                      )}
                    </div>
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button
                        onClick={toggleTestimonialMute}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-[#3D2B1F]/70 hover:bg-[#3D2B1F]/90 rounded-full backdrop-blur-md transition-colors shadow-md"
                        aria-label={testimonialMuted ? 'Unmute video' : 'Mute video'}
                      >
                        {testimonialMuted ? 'Sound: Off' : 'Sound: On'}
                      </button>
                    </div>
                  </div>
                </div>
                {/* Description right */}
                <div>
                  <Card className="p-6 md:p-7 bg-white border-[#FF8A65]/20 shadow-sm">
                    <h3 className="text-2xl font-semibold mb-3">What our students say</h3>
                    <p className="text-[#3D2B1F]/80 mb-3">
                      At Naidile Makeup Academy, our students often say that the guidance they received here helped them turn their love for makeup into a real career. The training helps them understand face shapes, how to choose the right products, maintain hygiene, and create looks that stay perfect even on camera.
                    </p>
                    <p className="text-[#3D2B1F]/80 mb-3">
                      Students really appreciate the step-by-step demos, guided practice, and industry tips that prepare them for real jobs — from bridal makeups and quick touch-ups to professional behavior during shoots and fashion shows. By the end, every student builds a strong routine and a professional portfolio.
                    </p>
                    <p className="text-[#3D2B1F]/90 font-medium mb-2">They get:</p>
                    <ul className="list-disc pl-5 space-y-2 text-[#3D2B1F]/80 mb-4">
                      <li>Hands-on practice with personal feedback in every session</li>
                      <li>Portfolio sessions with before/after looks, lighting, and final shots</li>
                      <li>Lessons on client handling, hygiene, and on-set behavior</li>
                      <li>Career guidance on pricing, personal branding, and social media</li>
                    </ul>
                    <p className="text-[#3D2B1F]/80">
                      Whether you’re just starting or improving advanced styles like HD or Airbrush Makeup, the academy helps you create your own unique makeup style — with caring trainers who support your growth every step of the way.
                    </p>
                  </Card>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Join the Academy / Enroll Now */}
      <section id="enroll" className="py-10 md:py-12 bg-gradient-to-b from-transparent to-[#FFF3EC]">
        <div className="container mx-auto px-4 content-max-width">
          <div className="rounded-3xl p-8 md:p-12 bg-white/70 backdrop-blur-md border border-[#FF8A65]/20 shadow-xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Academy</h2>
            <p className="text-[#3D2B1F]/80 mb-6 max-w-2xl mx-auto">
              Start your professional journey in makeup artistry. Get personalized guidance, practical exposure, and a supportive community.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a href="https://wa.me/918095834320" target="_blank" rel="noreferrer">
                <Button className="px-6 py-3 bg-[#FF8A65] hover:bg-[#FF7043] text-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 animate-breathe">
                  WhatsApp Us
                </Button>
              </a>
              <a href="mailto:naidilemakeupstudio@gmail.com">
                <Button variant="outline" className="px-6 py-3 rounded-xl border-[#FF8A65]/40 hover:bg-[#FF8A65]/10 transition-all duration-300">
                  Email Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-8 md:py-10">
        <div className="container mx-auto px-4 content-max-width">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Contact & Location</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-white border-[#FF8A65]/20">
              <h3 className="font-semibold text-xl mb-2">Address</h3>
              <p className="text-sm text-muted-foreground">#3275, H block, First cross, Dattagalli 3rd stage, Kanakadasa nagara, Mysore - 33</p>
              <p className="text-sm mt-2"><span className="font-semibold text-[#FF7043]">Academy Timings:</span> <span className="font-medium text-foreground">Mon - Fri: 11:00 AM – 3:00 PM</span></p>
            </Card>
            <Card className="p-6 bg-white border-[#FF8A65]/20">
              <h3 className="font-semibold text-xl mb-2">Quick Contact</h3>
              <p className="text-sm text-muted-foreground mb-4">Call/WhatsApp: 8095834320</p>
              <div className="flex gap-3">
                <a href="https://wa.me/918095834320" target="_blank" rel="noreferrer">
                  <Button className="bg-[#25D366] hover:bg-[#1EBE59] text-white">WhatsApp</Button>
                </a>
                <a href="mailto:naidile@example.com">
                  <Button variant="outline" className="hover:bg-[#FF8A65]/10">Email</Button>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Academy;



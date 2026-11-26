"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/siteContent";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Respect prefers-reduced-motion for auto image crossfade
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle entrance stagger synced after initial intro lift
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.55,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Gentle Apple-like scroll parallax on hero imagery
      if (bgParallaxRef.current && sectionRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[82dvh] w-full items-center overflow-hidden bg-[#064B16] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[86dvh] lg:pt-24 lg:pb-28"
    >
      {/* Full-bleed cinematic photography layers with smooth transitions */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 h-[112%] w-full will-change-transform"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : "low"}
                className={`object-cover object-center ${
                  isActive ? "hero-slow-zoom" : ""
                }`}
              />
            </div>
          );
        })}

        {/* Natural editorial contrast veil — subtle, no loud artificial gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#04240B]/88 via-[#064B16]/35 to-[#04240B]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04240B]/70 via-[#04240B]/25 to-transparent" />
      </div>

      {/* Foreground editorial copy & CTAs */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:px-12 pt-10"
      >
        <div className="max-w-5xl">
          <div className="hero-reveal mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#85C900]" />
            <span className="text-xs font-medium tracking-[0.16em] text-white/95 uppercase">
              DK ORGANICS · Pure Botanical Agriculture
            </span>
          </div>

          {/* <h1 className="hero-reveal font-display text-[clamp(2.25rem,1.3rem+3.8vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
            Nature from Our Village.
            <br />
            Strength for Your Soil.
          </h1> */}

          <h1 className="hero-reveal mt-3 font-display text-[clamp(1.65rem,1.1rem+2.2vw,2.85rem)] font-semibold leading-[1.22] tracking-[-0.015em] text-white">
            நம் மண்ணிலிருந்து இயற்கை வளம்... உங்கள் வயலுக்கு ஆரோக்கியமான பலம்!
          </h1>

          {/* <p className="hero-reveal mt-4 max-w-2xl text-[clamp(0.95rem,0.9rem+0.35vw,1.125rem)] font-normal leading-relaxed text-white/90">
            From the village of Vanamadevi, Cuddalore, DK Organic brings you neem-based agricultural products to support healthier soil and responsible farming. Rooted in rural knowledge, made for farmers.
          </p> */}

          <p className="hero-reveal mt-3 max-w-2xl rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-sm leading-relaxed text-white/90 backdrop-blur-sm">
            கடலூர் மாவட்டம் வானமாதேவி கிராமத்திலிருந்து, மண்ணின் ஆரோக்கியத்தையும் பொறுப்பான விவசாயத்தையும் ஆதரிக்கும் வேப்பம் சார்ந்த வேளாண் தயாரிப்புகளை DK Organic உங்களிடம் கொண்டு வருகிறது. கிராமப்புற அனுபவத்தின் ஊக்கத்துடன், விவசாயிகளுக்காக.
          </p>

          <div className="hero-reveal mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#product"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#product", -64);
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-4 text-sm font-semibold tracking-tight text-[#064B16] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-[#85C900] hover:text-[#04240B]"
            >
              <span>Explore Products / தயாரிப்புகளைப் பார்க்க</span>
              <ArrowDownRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact", -64);
              }}
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-4 text-sm font-medium tracking-tight text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/20"
            >
              Contact Us / தொடர்பு கொள்ள
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

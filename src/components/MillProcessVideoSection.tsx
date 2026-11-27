"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PlayCircle } from "lucide-react";
import { MILL_PROCESS_VIDEOS } from "@/data/siteContent";

export function MillProcessVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".mill-video-header", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".mill-video-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ".mill-video-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mill-process"
      ref={sectionRef}
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mill-video-header mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
              Inside Our Vanamadevi Mill · ஆலையின் நேரடி காட்சிகள்
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#064B16]">
              Cold-Pressed &amp; Milled in Real Time.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
            Watch the actual cold-press extraction and fine powder milling happening at DK Organic Agro Mills, Vanamadevi.
          </p>
        </div>

        <div className="mill-video-grid grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
          {MILL_PROCESS_VIDEOS.map((item) => (
            <article
              key={item.id}
              className="mill-video-card flex flex-col overflow-hidden rounded-[28px] border border-[#064B16]/12 bg-[#F7F8F3] shadow-[0_24px_60px_-36px_rgba(6,75,22,0.2)]"
            >
              {/* Full-bleed edge-to-edge video frame with zero dead space */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#04240B] sm:aspect-[16/11]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.posterSrc}
                  aria-label={`${item.title} video`}
                  className="h-full w-full object-cover"
                >
                  <source src={item.videoSrc} type="video/mp4" />
                </video>
                <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#064B16]/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur-md">
                  <PlayCircle
                    className="h-3.5 w-3.5 text-[#85C900]"
                    aria-hidden="true"
                  />
                  <span>{item.step}</span>
                </span>
              </div>

              {/* Clean, spacious editorial copy below */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#48A900] uppercase">
                    {item.tamilTitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#064B16] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#064B16]/10 pt-4 text-sm leading-relaxed text-[#0C1A0E]/80">
                  {item.tamilDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

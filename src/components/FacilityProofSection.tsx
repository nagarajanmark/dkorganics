"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REAL_FACILITY_GALLERY } from "@/data/siteContent";

export function FacilityProofSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".proof-header", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".proof-card", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ".proof-grid",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proof"
      ref={sectionRef}
      className="bg-[#F7F8F3] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="proof-header mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
              Trust, Photos &amp; Proof · உண்மைப் படங்கள் &amp; சான்று
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#064B16]">
              From Our Vanamadevi Mill to Your Field.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
            Unretouched photographs of our real packaging, raw neem seed drying, cold-press expeller, milling unit, and dispatch stock in Vanamadevi, Cuddalore.
          </p>
        </div>

        {/* Premium Bento Grid of Real Photos */}
        <div className="proof-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {REAL_FACILITY_GALLERY.map((item) => (
            <figure
              key={item.id}
              className="proof-card group flex flex-col overflow-hidden rounded-[24px] border border-[#064B16]/10 bg-white shadow-[0_20px_50px_-34px_rgba(6,75,22,0.22)] transition-colors duration-300 hover:border-[#48A900]/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9ECE3]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-[#064B16]/88 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <figcaption className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-[#48A900] uppercase">
                    {item.tamilTitle}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#064B16]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A4C]">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}


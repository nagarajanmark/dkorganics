"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageCircle, Quote } from "lucide-react";
import { CONTACT_INFO, FARMER_REVIEWS } from "@/data/siteContent";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function FarmerReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".reviews-header", {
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

      gsap.from(".review-card", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ".reviews-grid",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const shareWhatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello DK ORGANIC, I would like to share my farming experience with your neem products."
  )}`;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="reviews-header mb-9 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
              Farmer Reviews · விவசாயிகளின் கருத்துகள்
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#064B16]">
              Voices From the Field.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
            Authentic experiences shared in farmers&apos; own words, published only with their explicit permission.
          </p>
        </div>

        {FARMER_REVIEWS.length > 0 ? (
          <div className="reviews-grid grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
            {FARMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="review-card flex flex-col justify-between rounded-[24px] border border-[#064B16]/10 bg-[#F7F8F3]/75 p-7 shadow-[0_18px_45px_-34px_rgba(6,75,22,0.25)] transition-colors duration-300 hover:border-[#48A900]/35 hover:bg-white sm:p-8"
              >
                <div>
                  {review.photoSrc && (
                    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <Image
                        src={review.photoSrc}
                        alt={
                          review.photoAlt ??
                          `${review.name} — ${review.village}`
                        }
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        loading="lazy"
                        className="object-cover object-center"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex rounded-full bg-[#064B16]/8 px-3 py-1 text-[11px] font-semibold text-[#064B16]">
                      {review.productUsed}
                    </span>
                    <Quote
                      className="h-5 w-5 shrink-0 text-[#064B16]/20"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#0C1A0E]/85 sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-[#064B16]/10 pt-5">
                  <div>
                    <p className="font-display text-base font-semibold tracking-tight text-[#064B16]">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#4A5A4C]">
                      {review.village} · {review.crop}
                    </p>
                  </div>
                  <p className="rounded-xl bg-white/80 px-3 py-2 text-xs leading-relaxed text-[#4A5A4C]">
                    <span className="font-semibold text-[#064B16]">
                      Application:{" "}
                    </span>
                    {review.applicationDetails}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {/* Share your experience invitation */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-[#064B16]/12 bg-[#F7F8F3] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A85A0A] uppercase">
              Share Your Experience · உங்கள் அனுபவத்தைப் பகிருங்கள்
            </p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#064B16] sm:text-xl">
              Used DK ORGANIC on your farm? Share your crop &amp; application story with us.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={shareWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#48A900] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#064B16] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Share via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => scrollTo("#contact", -64)}
              className="inline-flex items-center gap-2 rounded-full border border-[#064B16]/20 bg-white px-5 py-3 text-xs font-semibold text-[#064B16] transition-colors hover:border-[#064B16] sm:text-sm"
            >
              <span>Inquiry Form</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

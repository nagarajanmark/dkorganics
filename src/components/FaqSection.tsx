"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SITE_FAQS } from "@/data/siteContent";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(SITE_FAQS[0]?.id ?? "");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="faq" className="bg-[#F7F8F3] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
            FAQs · அடிக்கடி கேட்கப்படும் கேள்விகள்
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#064B16]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
            Quick answers on Neem Cake Powder, Neem Oil dilution, crop suitability, pack sizes, and bulk delivery from our Vanamadevi mill.
          </p>
        </div>

        <div className="space-y-3.5">
          {SITE_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#064B16]/12 bg-white transition-colors duration-200 hover:border-[#48A900]/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5"
                >
                  <div>
                    <span className="block font-display text-base font-semibold tracking-tight text-[#064B16] sm:text-lg">
                      {item.question}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-[#48A900] sm:text-sm">
                      {item.tamilQuestion}
                    </span>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-[#064B16] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="border-t border-[#064B16]/8 bg-[#F7F8F3]/45 px-5 py-4 sm:px-7 sm:py-5"
                  >
                    <p className="text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
                      {item.answer}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0C1A0E]/80">
                      {item.tamilAnswer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


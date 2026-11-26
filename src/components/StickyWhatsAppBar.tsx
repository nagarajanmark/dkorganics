"use client";

import { MessageCircle, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/siteContent";

interface StickyWhatsAppBarProps {
  productName?: string;
}

export function StickyWhatsAppBar({ productName }: StickyWhatsAppBarProps) {
  const message = productName
    ? `Hello DK ORGANIC, I would like to order / inquire about ${productName}.`
    : CONTACT_INFO.whatsappMessage;

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>
      {/* Mobile-first sticky bottom action bar with large tap targets */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#064B16]/12 bg-white/95 px-3 py-2.5 shadow-[0_-10px_30px_-12px_rgba(6,75,22,0.18)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#064B16]/20 bg-[#F7F8F3] px-4 text-sm font-semibold text-[#064B16] transition-colors hover:bg-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-[1.4] items-center justify-center gap-2 rounded-full bg-[#48A900] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(72,169,0,0.45)] transition-colors hover:bg-[#064B16]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>

      {/* Desktop floating WhatsApp pill */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order or inquire on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#48A900] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(6,75,22,0.45)] transition-colors duration-300 hover:bg-[#064B16] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp Order</span>
      </a>
    </>
  );
}


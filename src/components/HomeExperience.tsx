"use client";

import { useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PageIntro } from "@/components/PageIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { NatureAgricultureSection } from "@/components/NatureAgricultureSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { StorytellingSection } from "@/components/StorytellingSection";
import { CommitmentSection } from "@/components/CommitmentSection";
import { FacilityProofSection } from "@/components/FacilityProofSection";
import { MillProcessVideoSection } from "@/components/MillProcessVideoSection";
import { FarmerReviewsSection } from "@/components/FarmerReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { StickyWhatsAppBar } from "@/components/StickyWhatsAppBar";

export function HomeExperience() {
  const [selectedInquiryProduct, setSelectedInquiryProduct] = useState(
    "Neem Cake Powder / வேப்பம் புண்ணாக்கு"
  );

  return (
    <SmoothScrollProvider>
      <PageIntro />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProductShowcase
          onSelectInquiryProduct={(title) => setSelectedInquiryProduct(title)}
        />
        <NatureAgricultureSection />
        <BenefitsSection />
        <div id="story">
          <StorytellingSection />
          <CommitmentSection />
        </div>
        <FacilityProofSection />
        <MillProcessVideoSection />
        {/* <FarmerReviewsSection /> */}
        <FaqSection />
      </main>
      <ContactFooterSection preselectedProduct={selectedInquiryProduct} />
      <StickyWhatsAppBar productName={selectedInquiryProduct} />
    </SmoothScrollProvider>
  );
}


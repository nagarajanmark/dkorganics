import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/ComingSoonPage";
import { HomeExperience } from "@/components/HomeExperience";
import {
  CONTACT_INFO,
  PRODUCT_LINEUP,
  SITE_COMING_SOON,
  SITE_FAQS,
} from "@/data/siteContent";

export const metadata: Metadata = SITE_COMING_SOON
  ? {
      title: "DK ORGANIC® | Coming Soon — Natural Organic Inputs for Healthy Crops",
      description:
        "DK ORGANIC website is launching soon. Contact C. Kumar (+91 63801 71836) at Vanamadevi, Cuddalore for pure Neem Cake Powder (வேப்பம் புண்ணாக்கு).",
      alternates: { canonical: "/" },
    }
  : {
      title:
        "DK Organic (DKOrganic) | Neem Cake Powder (வேப்பம் புண்ணாக்கு) & Neem Oil (வேப்ப எண்ணெய்) — Cuddalore",
      description:
        "Official website of DK Organic (DKOrganic / DK Organic Agro Mills) in Vanamadevi, Cuddalore — cold-pressed Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Neem Oil (வேப்ப எண்ணெய்) for healthy soil and sustainable agriculture.",
      alternates: { canonical: "/" },
    };

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Organization"],
        "@id": "https://dkorganics.in/#organization",
        name: "DK Organic",
        legalName: "DK Organic Agro Mills",
        alternateName: [
          "DKOrganic",
          "DK Organics",
          "DK Organic Agro Mills",
          "DK ஆர்கானிக் அக்ரோ மில்ஸ்",
          "டி.கே. இயற்கை வேளாண் ஆலை",
        ],
        url: "https://dkorganics.in",
        logo: "https://dkorganics.in/images/dk-organics-logo.png",
        image:
          "https://dkorganics.in/images/real/dk-organic-agro-mills-vanamadevi-facility.jpg",
        description:
          "DK Organic Agro Mills in Vanamadevi, Cuddalore specializes in cold-pressed Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Neem Oil (வேப்ப எண்ணெய்) for natural soil care and sustainable agriculture.",
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phoneDisplay,
        taxID: CONTACT_INFO.gstNo,
        hasMap: CONTACT_INFO.mapsQueryUrl,
        areaServed: [
          { "@type": "City", name: "Cuddalore" },
          { "@type": "State", name: "Tamil Nadu" },
          { "@type": "Country", name: "India" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT_INFO.addressLine1,
          addressLocality: "Vanamadevi, Cuddalore",
          addressRegion: "Tamil Nadu",
          postalCode: "607001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.7331346,
          longitude: 79.6639088,
        },
        founder: {
          "@type": "Person",
          name: CONTACT_INFO.proprietor,
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://dkorganics.in/#website",
        url: "https://dkorganics.in",
        name: "DK Organic",
        alternateName: ["DKOrganic", "DK Organics", "DK Organic Agro Mills"],
        inLanguage: ["en", "ta"],
        publisher: { "@id": "https://dkorganics.in/#organization" },
      },
      {
        "@type": "ItemList",
        name: "DK ORGANIC Agricultural Products",
        itemListElement: PRODUCT_LINEUP.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.title,
          url: `https://dkorganics.in/products/${product.id}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: SITE_FAQS.map((faq) => ({
          "@type": "Question",
          name: `${faq.question} (${faq.tamilQuestion})`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${faq.answer} ${faq.tamilAnswer}`,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {SITE_COMING_SOON ? <ComingSoonPage /> : <HomeExperience />}
    </>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dkorganics.in"),
  title: {
    default:
      "DK Organic (DKOrganic) | Neem Cake Powder (வேப்பம் புண்ணாக்கு) & Neem Oil — Vanamadevi, Cuddalore",
    template: "%s | DK Organic (DKOrganic)",
  },
  description:
    "DK Organic (DKOrganic / DK Organic Agro Mills) in Vanamadevi, Cuddalore — pure cold-pressed Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Neem Oil (வேப்ப எண்ணெய்) for natural soil care and sustainable agriculture in Tamil Nadu.",
  keywords: [
    "dk organic",
    "dkorganic",
    "dk organics",
    "dk organic cuddalore",
    "dk organic vanamadevi",
    "DK Organic Agro Mills",
    "DK Organic Neem Cake Powder",
    "DK Organic Neem Oil",
    "Neem Cake Powder",
    "Neem Cake Powder Cuddalore",
    "வேப்பம் புண்ணாக்கு",
    "Neem Oil",
    "Cold Pressed Neem Oil Tamil Nadu",
    "வேப்ப எண்ணெய்",
    "Cuddalore",
    "Vanamadevi",
    "Organic Agriculture Tamil Nadu",
    "Sustainable Farming",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/dk-organics-logo.png",
    apple: "/images/dk-organics-logo.png",
  },
  openGraph: {
    title:
      "DK Organic (DKOrganic) — Neem Cake Powder (வேப்பம் புண்ணாக்கு) & Neem Oil (வேப்ப எண்ணெய்)",
    description:
      "DK Organic (DKOrganic) in Vanamadevi, Cuddalore — pure Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Cold-Pressed Neem Oil (வேப்ப எண்ணெய்) for natural soil care and sustainable farming.",
    url: "https://dkorganics.in",
    type: "website",
    locale: "en_IN",
    alternateLocale: ["ta_IN"],
    siteName: "DK Organic",
    images: [
      {
        url: "/images/real/dk-organic-agro-mills-vanamadevi-facility.jpg",
        width: 1200,
        height: 900,
        alt: "DK Organic Agro Mills (DKOrganic) facility in Vanamadevi, Cuddalore",
      },
      {
        url: "/images/product-neem-cake-pack.jpg",
        width: 1200,
        height: 900,
        alt: "DK Organic Neem Cake Powder (வேப்பம் புண்ணாக்கு)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DK Organic (DKOrganic) | Neem Cake Powder & Cold-Pressed Neem Oil",
    description:
      "DK Organic (DKOrganic) in Vanamadevi, Cuddalore — pure cold-pressed Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Neem Oil (வேப்ப எண்ணெய்).",
    images: ["/images/real/dk-organic-agro-mills-vanamadevi-facility.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="bg-[#F7F8F3] text-[#0C1A0E] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#064B16] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

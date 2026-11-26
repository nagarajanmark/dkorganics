import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Package,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { StickyWhatsAppBar } from "@/components/StickyWhatsAppBar";
import {
  CONTACT_INFO,
  PRODUCT_LINEUP,
  USAGE_DOSAGE_GUIDES,
} from "@/data/siteContent";

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCT_LINEUP.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_LINEUP.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found — DK ORGANIC",
    };
  }

  return {
    title: `${product.title} (${product.tamilLabel})`,
    description: `${product.description} Explore composition, benefits, suitable crops, dosage, pack sizes, FAQs and ordering information from DK Organic (DKOrganic) in Vanamadevi, Cuddalore.`,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.title} — DK Organic (DKOrganic)`,
      description: product.description,
      url: `https://dkorganics.in/products/${product.id}`,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: product.image,
          width: 1200,
          height: 900,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} — DK Organic (DKOrganic)`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;
  const product = PRODUCT_LINEUP.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const usageGuide = USAGE_DOSAGE_GUIDES.find(
    (guide) => guide.productId === product.id
  );
  const otherProduct = PRODUCT_LINEUP.find((item) => item.id !== product.id);
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello DK ORGANIC, I would like to inquire about ${product.title} (${product.tamilLabel}).`
  )}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://dkorganics.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Products",
            item: "https://dkorganics.in/#product",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: `https://dkorganics.in/products/${product.id}`,
          },
        ],
      },
      {
        "@type": "Product",
        name: product.title,
        alternateName: product.tamilLabel,
        description: product.description,
        image: product.photos.map((p) => `https://dkorganics.in${p.src}`),
        category: "Agricultural Organic Input",
        brand: {
          "@type": "Brand",
          name: "DK Organic",
          alternateName: ["DKOrganic", "DK Organics"],
        },
        manufacturer: {
          "@type": "Organization",
          name: "DK Organic Agro Mills",
          alternateName: ["DK Organic", "DKOrganic"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "No.13, Main Road, Vanamadevi",
            addressLocality: "Cuddalore",
            addressRegion: "Tamil Nadu",
            postalCode: "607001",
            addressCountry: "IN",
          },
          telephone: CONTACT_INFO.phoneDisplay,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: product.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="bg-white pt-24 sm:pt-28">
        {/* 1. Product Hero & Description (English + Tamil) */}
        <section className="pb-14 sm:pb-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Link
              href="/#product"
              className="inline-flex items-center gap-2 rounded-full border border-[#064B16]/15 bg-[#F7F8F3] px-4 py-2 text-xs font-semibold tracking-tight text-[#064B16] transition-colors hover:bg-[#064B16] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Our Products</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[28px] bg-[#F7F8F3] shadow-[0_30px_70px_-36px_rgba(6,75,22,0.22)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#064B16]/8 bg-[#F7F8F3]/95 px-6 py-4">
                    <span className="text-xs font-medium tracking-wide text-[#064B16]/80">
                      {product.aspectLabel}
                    </span>
                    <span className="text-xs font-semibold text-[#48A900]">
                      {product.tamilLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#48A900] uppercase">
                  {product.eyebrow} · {product.tamilLabel}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2rem,1.3rem+2.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#064B16]">
                  {product.title}
                </h1>
                <p className="mt-3 text-base font-medium text-[#A85A0A] sm:text-lg">
                  {product.subtitle}
                </p>

                <p className="mt-4 text-base leading-relaxed text-[#4A5A4C] sm:text-lg">
                  {product.description}
                </p>
                <p className="mt-3 rounded-2xl border border-[#064B16]/10 bg-[#F7F8F3]/80 px-4 py-3 text-sm leading-relaxed text-[#0C1A0E]/85">
                  {product.tamilDescription}
                </p>

                <ul className="mt-5 space-y-2">
                  {product.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#0C1A0E] sm:text-base"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#48A900]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#48A900] px-6 py-3.5 text-sm font-semibold tracking-tight text-white shadow-[0_14px_30px_-12px_rgba(72,169,0,0.45)] transition-colors hover:bg-[#064B16]"
                  >
                    <span>Order / Inquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#064B16]/20 bg-[#F7F8F3] px-6 py-3.5 text-sm font-semibold tracking-tight text-[#064B16] transition-colors hover:border-[#064B16] hover:bg-white"
                  >
                    <span>Send Supply Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Composition / Specification & Intended Use */}
        <section className="border-y border-[#064B16]/10 bg-[#F7F8F3] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-[24px] border border-[#064B16]/10 bg-white p-7 sm:p-8 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                  Composition &amp; Specification
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16]">
                  Product Profile
                </h2>
                <dl className="mt-5 divide-y divide-[#064B16]/10">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <dt className="text-xs font-semibold tracking-wider text-[#4A5A4C] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#0C1A0E]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col justify-between rounded-[24px] border border-[#064B16]/10 bg-white p-7 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                    Intended Use · பயன்பாட்டு நோக்கம்
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16]">
                    Agricultural Purpose
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
                    {product.intendedUse}
                  </p>
                  <p className="mt-3 rounded-2xl bg-[#F7F8F3] px-4 py-3 text-sm leading-relaxed text-[#0C1A0E]/85">
                    {product.tamilIntendedUse}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#064B16]/10 pt-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#48A900] uppercase">
                    Suitable Crops · பொருத்தமான பயிர்கள்
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.suitableCrops.map((crop) => (
                      <span
                        key={crop}
                        className="inline-flex rounded-full border border-[#064B16]/12 bg-[#F7F8F3] px-3.5 py-1.5 text-xs font-medium text-[#064B16]"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Detailed Benefits Section */}
        <section id="product-benefits" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                Key Benefits · முக்கிய நன்மைகள்
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#064B16]">
                Why Farmers Choose {product.label.split(" / ")[0]}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
              {product.detailedBenefits.map((benefit, idx) => (
                <article
                  key={benefit.title}
                  className="rounded-[24px] border border-[#064B16]/10 bg-[#F7F8F3]/70 p-7 shadow-[0_18px_45px_-34px_rgba(6,75,22,0.2)] sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#48A900] uppercase">
                      {benefit.tamilTitle}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white font-display text-xs font-semibold text-[#064B16]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#064B16]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Dosage & Application Method */}
        {usageGuide && (
          <section id="product-usage" className="bg-[#F7F8F3] py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                    Dosage &amp; Application Method · அளவு &amp; இடும் முறை
                  </p>
                  <h2 className="mt-2.5 font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#064B16]">
                    Recommended Field Application
                  </h2>
                </div>
                <p className="max-w-lg text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
                  {usageGuide.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
                {usageGuide.items.map((item) => (
                  <div
                    key={item.crop}
                    className="flex flex-col justify-between rounded-[24px] border border-[#064B16]/10 bg-white p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[#48A900]">
                        <Sprout className="h-4 w-4" aria-hidden="true" />
                        <span className="text-xs font-semibold tracking-wide uppercase">
                          {item.tamilCrop}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#064B16]">
                        {item.crop}
                      </h3>
                      <p className="mt-3 inline-flex rounded-full bg-[#064B16] px-3.5 py-1.5 text-xs font-semibold text-white">
                        {item.dosage}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#064B16]/10 pt-4 text-sm leading-relaxed text-[#4A5A4C]">
                      {item.method}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Pack Sizes & Storage / Safety Guidance */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-[24px] border border-[#064B16]/10 bg-[#F7F8F3] p-7 sm:p-8 lg:col-span-5">
                <div className="flex items-center gap-2.5 text-[#064B16]">
                  <Package className="h-5 w-5 text-[#48A900]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                    Pack Sizes · பேக்கிங் அளவுகள்
                  </p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16]">
                  Available Packaging Options
                </h2>
                <ul className="mt-5 space-y-3">
                  {product.packSizes.map((pack) => (
                    <li
                      key={pack}
                      className="flex items-center justify-between rounded-xl border border-[#064B16]/10 bg-white px-4 py-3 text-sm font-medium text-[#064B16]"
                    >
                      <span>{pack}</span>
                      <CheckCircle2
                        className="h-4 w-4 text-[#48A900]"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#064B16]/10 bg-[#F7F8F3] p-7 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-[#064B16]">
                  <ShieldAlert
                    className="h-5 w-5 text-[#A85A0A]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                    Storage &amp; Safety Guidance
                  </p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16]">
                  Handling &amp; Care Instructions
                </h2>
                <ul className="mt-5 space-y-3">
                  {product.storageAndSafety.map((note, idx) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 rounded-xl border border-[#064B16]/10 bg-white px-4 py-3.5 text-sm leading-relaxed text-[#4A5A4C]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#064B16]/10 font-display text-[11px] font-semibold text-[#064B16]">
                        {idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Product Photos */}
        <section className="bg-[#F7F8F3] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                Product Gallery · புகைப்படங்கள்
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16] sm:text-3xl">
                Closer Look
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
              {product.photos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-[22px] border border-[#064B16]/10 bg-white"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-xs font-medium text-[#064B16]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQs & Cross-link */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#064B16] sm:text-3xl">
                Common Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {product.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-[22px] border border-[#064B16]/10 bg-[#F7F8F3]/75 p-6"
                >
                  <h3 className="font-display text-base font-semibold tracking-tight text-[#064B16]">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A4C]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            {otherProduct && (
              <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-[#064B16]/12 bg-[#F7F8F3] p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#A85A0A] uppercase">
                    Explore Our Other Formulation
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#064B16] sm:text-xl">
                    {otherProduct.title} · {otherProduct.tamilLabel}
                  </p>
                </div>
                <Link
                  href={`/products/${otherProduct.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#064B16] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#48A900] sm:text-sm"
                >
                  <span>View {otherProduct.label.split(" / ")[0]}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
      <ContactFooterSection preselectedProduct={product.title} />
      <StickyWhatsAppBar productName={`${product.title} (${product.tamilLabel})`} />
    </SmoothScrollProvider>
  );
}

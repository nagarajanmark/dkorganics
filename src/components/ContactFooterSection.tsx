"use client";

import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Send,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/siteContent";
import MeadowRiseFooter, { type MeadowSocial } from "@/components/ui/meadow-rise-footer";
import { useSmoothScroll } from "./SmoothScrollProvider";

const NAME_REGEX = /^[A-Za-z\u0B80-\u0BFF\s.'-]{2,80}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

interface ContactFooterSectionProps {
  preselectedProduct?: string;
}

export function ContactFooterSection({
  preselectedProduct = "Neem Cake Powder / வேப்பம் புண்ணாக்கு",
}: ContactFooterSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [location, setLocation] = useState("");
  const [product, setProduct] = useState(preselectedProduct);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<{
    name: boolean;
    mobile: boolean;
  }>({ name: false, mobile: false });

  const isNameValid = NAME_REGEX.test(name.trim());
  const isMobileValid = MOBILE_REGEX.test(mobile);

  const handleNameChange = (value: string) => {
    // Allow only English/Tamil letters, spaces, dots, apostrophes, and hyphens
    const sanitized = value.replace(/[^A-Za-z\u0B80-\u0BFF\s.'-]/g, "");
    setName(sanitized.slice(0, 80));
  };

  const handleMobileChange = (value: string) => {
    // Allow digits only (max 10 digits)
    const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
    setMobile(digitsOnly);
  };

  useEffect(() => {
    setProduct(preselectedProduct);
  }, [preselectedProduct]);

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    CONTACT_INFO.whatsappMessage
  )}`;

  const formWhatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    [
      `Hello DK ORGANIC,`,
      name.trim() ? `Name: ${name.trim()}` : "",
      mobile.trim() ? `Mobile: ${mobile.trim()}` : "",
      location.trim() ? `District & Village: ${location.trim()}` : "",
      `Product: ${product}`,
      quantity.trim() ? `Quantity: ${quantity.trim()}` : "",
      message.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, mobile: true });
    setSubmitError("");

    if (!isNameValid || !isMobileValid || !consent) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile,
          location: location.trim(),
          product,
          quantity: quantity.trim(),
          message: message.trim(),
          consent,
          website,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setSubmitError(
          data.error ||
            "Unable to send enquiry right now. Please use WhatsApp Enquiry."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending enquiry. Please use WhatsApp Enquiry or call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const footerSocials: MeadowSocial[] = CONTACT_INFO.socials.map((social) => ({
    icon: social.name.toLowerCase() as MeadowSocial["icon"],
    href: social.href,
    label: social.name,
  }));

  const handleFooterLinkClick = (
    href: string,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollTo(href, href === "#hero" ? 0 : -68);
  };

  return (
    <div id="contact" className="bg-[#F7F8F3]">
      {/* Contact section */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-10 max-w-3xl sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A85A0A] uppercase">
            Contact &amp; Order · தொடர்பு &amp; ஆர்டர்
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.25rem+2.5vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#064B16]">
            Need Neem-Based Agricultural Products? Talk to Us.
          </h2>
          <p className="mt-2.5 text-base font-medium leading-relaxed text-[#064B16]/85 sm:text-lg">
            வேளாண் பயன்பாட்டிற்கு வேப்பம் சார்ந்த தயாரிப்புகள் வேண்டுமா? எங்களைத் தொடர்பு கொள்ளுங்கள்.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5A4C] sm:text-base">
            Contact DK Organic for product details, available pack sizes, bulk orders and delivery enquiries.
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4A5A4C]">
            தயாரிப்பு விவரங்கள், கிடைக்கும் பேக்கிங் அளவுகள், மொத்த ஆர்டர்கள் மற்றும் டெலிவரி தொடர்பான தகவல்களுக்கு DK Organic-ஐத் தொடர்பு கொள்ளுங்கள்.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Contact Information & Direct Actions */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="group flex items-start gap-4 rounded-2xl border border-[#064B16]/10 bg-white p-4.5 transition-all duration-300 hover:border-[#48A900]/45 hover:shadow-[0_14px_34px_-22px_rgba(6,75,22,0.28)] sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F7F8F3] text-[#064B16] transition-colors group-hover:bg-[#064B16] group-hover:text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#A85A0A] uppercase">
                    Phone Number
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold text-[#0C1A0E]">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-[#064B16]/10 bg-white p-4.5 transition-all duration-300 hover:border-[#48A900]/45 hover:shadow-[0_14px_34px_-22px_rgba(6,75,22,0.28)] sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F7F8F3] text-[#064B16] transition-colors group-hover:bg-[#064B16] group-hover:text-white">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#A85A0A] uppercase">
                    Email Address
                  </span>
                  <span className="mt-1 block break-all font-display text-lg font-semibold text-[#0C1A0E]">
                    {CONTACT_INFO.email}
                  </span>
                </div>
              </a>

              <div className="rounded-2xl border border-[#064B16]/10 bg-white p-4.5 sm:p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F7F8F3] text-[#064B16]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold tracking-wider text-[#A85A0A] uppercase">
                      Business Address
                    </span>
                    <p className="mt-1 font-display text-base font-semibold text-[#0C1A0E]">
                      {CONTACT_INFO.addressLine1}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#4A5A4C]">
                      {CONTACT_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 pl-0 sm:pl-15">
                  <a
                    href={CONTACT_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight text-[#064B16] underline decoration-[#48A900]/50 underline-offset-4 transition-colors hover:text-[#48A900]"
                  >
                    <span>Open Google Maps Location</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map filling the gap */}
              <div className="overflow-hidden rounded-2xl border border-[#064B16]/10 bg-white p-1.5">
                <iframe
                  title="DK Organic Agro Mills Location Map"
                  src={CONTACT_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full rounded-xl border-0 sm:h-64"
                />
              </div>
            </div>

            {/* Prominent WhatsApp Direct Contact CTA */}
            <div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#48A900] px-7 py-4 text-sm font-semibold tracking-tight text-white shadow-[0_14px_34px_-12px_rgba(72,169,0,0.55)] transition-all duration-300 hover:bg-[#064B16]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Chat with DK ORGANICS on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Minimal Luxury Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#064B16]/10 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(6,75,22,0.16)] sm:p-8">
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F8F3] text-[#48A900]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#064B16]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4A5A4C]">
                    We have recorded your inquiry regarding{" "}
                    <span className="font-medium text-[#0C1A0E]">{product}</span>.
                    For immediate assistance, you may also connect directly via WhatsApp or phone.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={formWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#48A900] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#064B16]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Directly on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setMobile("");
                        setLocation("");
                        setQuantity("");
                        setMessage("");
                        setTouched({ name: false, mobile: false });
                      }}
                      className="rounded-full border border-[#064B16]/20 px-6 py-2.5 text-xs font-semibold text-[#064B16] transition-colors hover:bg-[#F7F8F3]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#064B16]">
                      Product &amp; Bulk Order Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5A4C]">
                      Share your details for pack sizes, pricing, and delivery availability.
                    </p>
                  </div>

                  {/* Honeypot field for bot protection */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="inquiry-website">Website</label>
                    <input
                      id="inquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                      >
                        Name / பெயர் *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={80}
                        autoComplete="name"
                        value={name}
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, name: true }))
                        }
                        onChange={(e) => handleNameChange(e.target.value)}
                        aria-invalid={touched.name && !isNameValid}
                        placeholder="Full name / முழுப் பெயர்"
                        className="w-full rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] placeholder:text-[#4A5A4C]/55 transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                      />
                      {touched.name && !isNameValid && (
                        <p className="mt-1.5 text-xs text-[#A85A0A]">
                          Enter a valid name using letters only (min 2 characters).
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-mobile"
                        className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                      >
                        Mobile number / கைபேசி எண் *
                      </label>
                      <input
                        id="inquiry-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        required
                        minLength={10}
                        maxLength={10}
                        autoComplete="tel-national"
                        value={mobile}
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, mobile: true }))
                        }
                        onChange={(e) => handleMobileChange(e.target.value)}
                        aria-invalid={touched.mobile && !isMobileValid}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] placeholder:text-[#4A5A4C]/55 transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                      />
                      {touched.mobile && !isMobileValid && (
                        <p className="mt-1.5 text-xs text-[#A85A0A]">
                          Enter a valid 10-digit mobile number (numbers only).
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-location"
                      className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                    >
                      District and village / மாவட்டம் மற்றும் கிராமம்
                    </label>
                    <input
                      id="inquiry-location"
                      name="location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Cuddalore, Vanamadevi"
                      className="w-full rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] placeholder:text-[#4A5A4C]/55 transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-product"
                        className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                      >
                        Product / தயாரிப்பு
                      </label>
                      <select
                        id="inquiry-product"
                        name="product"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="w-full rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                      >
                        <option value="Neem Cake Powder / வேப்பம் புண்ணாக்கு">
                          Neem Cake Powder / வேப்பம் புண்ணாக்கு
                        </option>
                        <option value="Neem Oil / வேப்ப எண்ணெய்">
                          Neem Oil / வேப்ப எண்ணெய்
                        </option>
                        <option value="Bulk Supply — Neem Cake Powder / வேப்பம் புண்ணாக்கு">
                          Bulk — Neem Cake Powder / வேப்பம் புண்ணாக்கு
                        </option>
                        <option value="Bulk Supply — Neem Oil / வேப்ப எண்ணெய்">
                          Bulk — Neem Oil / வேப்ப எண்ணெய்
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-quantity"
                        className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                      >
                        Quantity / அளவு
                      </label>
                      <input
                        id="inquiry-quantity"
                        name="quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g., 50 kg / 5 Litre / Bulk"
                        className="w-full rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] placeholder:text-[#4A5A4C]/55 transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-2 block text-xs font-semibold tracking-wider text-[#0C1A0E]/80 uppercase"
                    >
                      Message / செய்தி
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your crop, pack size preference, or delivery questions..."
                      className="w-full resize-y rounded-xl border border-[#064B16]/15 bg-[#F7F8F3]/60 px-4 py-3.5 text-sm text-[#0C1A0E] placeholder:text-[#4A5A4C]/55 transition-colors focus:border-[#48A900] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Privacy & Consent */}
                  <label className="flex items-start gap-3 rounded-xl border border-[#064B16]/10 bg-[#F7F8F3]/70 p-3.5 text-xs leading-relaxed text-[#4A5A4C]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#064B16]/30 accent-[#064B16]"
                    />
                    <span>
                      I consent to DK Organic using my contact details solely to respond to this product, bulk order, or delivery enquiry.{" "}
                      <span className="block text-[11px] text-[#4A5A4C]/85">
                        இந்த விசாரணையின் மூலம் உங்கள் தயாரிப்பு மற்றும் டெலிவரி தகவல்களுக்குப் பதிலளிக்க மட்டுமே உங்கள் விவரங்களைப் பயன்படுத்த சம்மதிக்கிறீர்கள்.
                      </span>
                    </span>
                  </label>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#A85A0A]/30 bg-[#A85A0A]/10 px-4 py-3 text-xs font-medium text-[#A85A0A]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={!consent || submitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#064B16] px-7 py-4 text-sm font-semibold tracking-tight text-white transition-colors duration-300 hover:bg-[#48A900] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                      <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={formWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#48A900]/35 bg-[#F7F8F3] px-6 py-4 text-sm font-semibold tracking-tight text-[#064B16] transition-colors hover:bg-[#48A900] hover:text-white sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <MeadowRiseFooter
        name={CONTACT_INFO.brandName}
        brandHref="#hero"
        heading={"Grow *living soil*\nwith DK Organics."}
        subheading="Pure Neem Cake Powder (வேப்பம் புண்ணாக்கு) & Neem Oil (வேப்ப எண்ணெய்) crafted for natural soil care and sustainable agriculture."
        cta={{ label: "Explore Neem Cake Powder", href: "#product" }}
        tagline="Neem Cake Powder / வேப்பம் புண்ணாக்கு · Natural Soil Care & Sustainable Agriculture."
        placeholder="Enter your email for updates"
        successMessage="Thank you. We will keep you updated on seasonal harvests and supply."
        columns={[
          {
            title: "Explore",
            links: [
              { label: "Home", href: "#hero" },
              { label: "Product", href: "#product" },
              { label: "Nature", href: "#nature" },
              { label: "Home", href: "#hero" },
              { label: "Our Products", href: "#product" },
              { label: "Benefits & Usage", href: "#benefits" },
            ],
          },
          {
            title: "Journey",
            links: [
              { label: "Our Story", href: "#story" },
              { label: "Farmer Reviews", href: "#reviews" },
              { label: "Contact Us", href: "#contact" },
            ],
          },
          {
            title: "Connect",
            links: [
              { label: CONTACT_INFO.phoneDisplay, href: CONTACT_INFO.phoneHref },
              { label: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
              { label: CONTACT_INFO.shortLocation, href: CONTACT_INFO.mapsQueryUrl },
            ],
          },
        ]}
        socials={footerSocials}
        legal={[
          { label: "Natural Soil Care", href: "#commitment" },
          { label: "Contact Us", href: "#contact" },
        ]}
        onLinkClick={handleFooterLinkClick}
        preset="meadow"
        palette={{
          sky: ["#F7F8F3", "#E9ECE3"],
          haze: "#E3E7DC",
        }}
        height="920px"
        heroHeight="clamp(440px, 60svh, 620px)"
        fontFamily="var(--font-sans)"
      />
    </div>
  );
}


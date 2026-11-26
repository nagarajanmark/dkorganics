"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSmoothScroll } from "./SmoothScrollProvider";
import type { ProductId } from "@/data/siteContent";

const PRODUCT_SUBLINKS: {
  id: ProductId;
  label: string;
  tamilLabel: string;
  href: string;
}[] = [
  {
    id: "neem-cake-powder",
    label: "Neem Cake Powder",
    tamilLabel: "வேப்பம் புண்ணாக்கு",
    href: "/products/neem-cake-powder",
  },
  {
    id: "neem-oil",
    label: "Neem Oil",
    tamilLabel: "வேப்ப எண்ணெய்",
    href: "/products/neem-oil",
  },
];

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomePage = pathname === "/" || pathname === "/preview";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    setProductsOpen(false);

    if (isHomePage) {
      scrollTo(hash, hash === "#hero" ? 0 : -68);
    } else {
      router.push(`/${hash}`);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-3.5 ring-1 ring-inset ring-white/75 transition-all duration-500 backdrop-saturate-150 sm:h-[52px] sm:px-5 ${
          scrolled
            ? "border border-[#064B16]/16 bg-white/72 shadow-[0_14px_34px_-12px_rgba(6,75,22,0.22),0_2px_8px_-2px_rgba(12,26,14,0.08)] backdrop-blur-2xl"
            : "border border-[#064B16]/14 bg-white/55 shadow-[0_10px_28px_-12px_rgba(6,75,22,0.2),0_2px_8px_-2px_rgba(12,26,14,0.06)] backdrop-blur-xl"
        }`}
      >
        <a
          href={isHomePage ? "#hero" : "/"}
          onClick={(e) => handleAnchorClick(e, "#hero")}
          aria-label="DK ORGANICS — Back to top"
          className="inline-flex items-center rounded-full px-1 py-0.5 transition-opacity duration-300 hover:opacity-85"
        >
          <BrandLogo variant="nav" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 md:flex lg:gap-6"
        >
          <a
            href={isHomePage ? "#hero" : "/"}
            onClick={(e) => handleAnchorClick(e, "#hero")}
            className="text-[13px] font-medium tracking-tight text-[#0C1A0E]/85 transition-colors duration-300 hover:text-[#064B16]"
          >
            Home
          </a>

          {/* Our Products dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[13px] font-medium tracking-tight text-[#0C1A0E]/85 transition-colors duration-300 hover:text-[#064B16]"
            >
              <span>Our Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  productsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-[#064B16]/12 bg-white/95 p-2 shadow-[0_18px_40px_-14px_rgba(6,75,22,0.25)] backdrop-blur-2xl">
                  {PRODUCT_SUBLINKS.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      onClick={() => {
                        setProductsOpen(false);
                        setMobileOpen(false);
                      }}
                      className="flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F7F8F3]"
                    >
                      <span className="text-[13px] font-semibold tracking-tight text-[#064B16]">
                        {product.label}
                      </span>
                      <span className="text-[11px] font-medium text-[#4A5A4C]">
                        {product.tamilLabel}
                      </span>
                    </Link>
                  ))}
                  <a
                    href={isHomePage ? "#product" : "/#product"}
                    onClick={(e) => handleAnchorClick(e, "#product")}
                    className="mt-1 block border-t border-[#064B16]/10 px-3.5 pt-2.5 pb-1.5 text-[11px] font-semibold tracking-wide text-[#48A900] uppercase hover:text-[#064B16]"
                  >
                    View All Products →
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href={isHomePage ? "#benefits" : "/#benefits"}
            onClick={(e) => handleAnchorClick(e, "#benefits")}
            className="text-[13px] font-medium tracking-tight text-[#0C1A0E]/85 transition-colors duration-300 hover:text-[#064B16]"
          >
            Benefits &amp; Usage
          </a>

          <a
            href={isHomePage ? "#story" : "/#story"}
            onClick={(e) => handleAnchorClick(e, "#story")}
            className="text-[13px] font-medium tracking-tight text-[#0C1A0E]/85 transition-colors duration-300 hover:text-[#064B16]"
          >
            Our Story
          </a>

          <a
            href={isHomePage ? "#reviews" : "/#reviews"}
            onClick={(e) => handleAnchorClick(e, "#reviews")}
            className="text-[13px] font-medium tracking-tight text-[#0C1A0E]/85 transition-colors duration-300 hover:text-[#064B16]"
          >
            Farmer Reviews
          </a>
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#064B16] px-4 py-1.5 text-xs font-medium tracking-tight text-white transition-all duration-300 hover:bg-[#48A900] hover:shadow-[0_10px_24px_-8px_rgba(72,169,0,0.5)] sm:text-[13px]"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#064B16]/15 bg-white/75 text-[#064B16] backdrop-blur-md transition-colors hover:bg-white md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="pointer-events-auto mx-auto mt-2 max-w-5xl rounded-3xl border border-[#064B16]/14 bg-white/88 p-5 ring-1 ring-inset ring-white/75 shadow-[0_18px_40px_-16px_rgba(6,75,22,0.24)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            <a
              href={isHomePage ? "#hero" : "/"}
              onClick={(e) => handleAnchorClick(e, "#hero")}
              className="flex items-center justify-between border-b border-[#064B16]/8 pb-2.5 text-sm font-medium text-[#0C1A0E] transition-colors hover:text-[#48A900]"
            >
              <span>Home</span>
              <span className="text-xs text-[#4A5A4C]">முகப்பு</span>
            </a>

            <div className="border-b border-[#064B16]/8 pb-3">
              <a
                href={isHomePage ? "#product" : "/#product"}
                onClick={(e) => handleAnchorClick(e, "#product")}
                className="flex items-center justify-between text-sm font-medium text-[#0C1A0E] transition-colors hover:text-[#48A900]"
              >
                <span>Our Products</span>
                <span className="text-xs text-[#4A5A4C]">எங்கள் தயாரிப்புகள்</span>
              </a>
              <div className="mt-2 flex flex-col gap-2 pl-3">
                {PRODUCT_SUBLINKS.map((product) => (
                  <Link
                    key={product.id}
                    href={product.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl bg-[#F7F8F3]/80 px-3 py-2 text-xs font-medium text-[#064B16] transition-colors hover:bg-[#F7F8F3]"
                  >
                    <span>{product.label}</span>
                    <span className="text-[11px] text-[#4A5A4C]">
                      {product.tamilLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={isHomePage ? "#benefits" : "/#benefits"}
              onClick={(e) => handleAnchorClick(e, "#benefits")}
              className="flex items-center justify-between border-b border-[#064B16]/8 pb-2.5 text-sm font-medium text-[#0C1A0E] transition-colors hover:text-[#48A900]"
            >
              <span>Benefits &amp; Usage &amp; Dosage</span>
              <span className="text-xs text-[#4A5A4C]">நன்மைகள் &amp; அளவு</span>
            </a>

            <a
              href={isHomePage ? "#story" : "/#story"}
              onClick={(e) => handleAnchorClick(e, "#story")}
              className="flex items-center justify-between border-b border-[#064B16]/8 pb-2.5 text-sm font-medium text-[#0C1A0E] transition-colors hover:text-[#48A900]"
            >
              <span>Our Story</span>
              <span className="text-xs text-[#4A5A4C]">எங்கள் கதை</span>
            </a>

            <a
              href={isHomePage ? "#reviews" : "/#reviews"}
              onClick={(e) => handleAnchorClick(e, "#reviews")}
              className="flex items-center justify-between border-b border-[#064B16]/8 pb-2.5 text-sm font-medium text-[#0C1A0E] transition-colors hover:text-[#48A900]"
            >
              <span>Farmer Reviews</span>
              <span className="text-xs text-[#4A5A4C]">விவசாயிகளின் கருத்துகள்</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, "#contact")}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#064B16] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#48A900]"
            >
              <span>Contact Us · தொடர்பு கொள்ள</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Laptop,
  Monitor,
  Cpu,
  HardDrive,
  Mouse,
  Wifi,
  Printer,
  ShoppingCart,
} from "lucide-react";
import { TICKER_ITEMS, SHOP_CATEGORY_TILES } from "@/data/homeBannersData";
import { PRODUCTS } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

const CATEGORY_ICON_MAP = {
  laptop: Laptop,
  desktop: Monitor,
  cpu: Cpu,
  storage: HardDrive,
  monitor: Monitor,
  mouse: Mouse,
  wifi: Wifi,
  printer: Printer,
};

const HERO_POSTER_SLIDES = [
  {
    id: "slide-1",
    src: "/images/banners/hero-slide-1.jpg",
    alt: "Custom PCs, Laptops & IT Solutions — Winter Tech Dhamaka up to 33% off",
    href: "/shop",
  },
  {
    id: "slide-2",
    src: "/images/banners/hero-slide-2.jpg",
    alt: "HP Victus Gaming 15 RTX 3050 Flash Deal at ₹69,990",
    href: "/shop?category=Laptops%20%26%20Notebooks",
  },
  {
    id: "slide-3",
    src: "/images/banners/hero-slide-3.jpg",
    alt: "Same-Day Doorstep Laptop & Desktop Repair in Tiruvallur",
    href: "/book-doorstep",
  },
  {
    id: "slide-4",
    src: "/images/banners/hero-slide-4.jpg",
    alt: "Business Laptop Rentals from ₹799/month & Annual AMC Plans",
    href: "/rental",
  },
];

const DUAL_POSTERS = [
  {
    id: "dual-1",
    src: "/images/banners/dual-desktop-bundle.jpg",
    alt: "Dell Business Desktop Complete Setup ₹38,990",
    href: "/shop?category=Desktops%20%26%20All-in-Ones",
  },
  {
    id: "dual-2",
    src: "/images/banners/dual-doorstep-repair.jpg",
    alt: "Same-Day Doorstep Laptop & PC Repair",
    href: "/book-doorstep",
  },
  {
    id: "dual-3",
    src: "/images/banners/dual-amc-plans.jpg",
    alt: "Annual Maintenance (AMC) Plans from ₹2,999/Yr",
    href: "/amc",
  },
  {
    id: "dual-4",
    src: "/images/banners/dual-monitors-sale.jpg",
    alt: "LG 24 inch 100Hz IPS Monitors 25% Off at ₹8,999",
    href: "/shop?category=Monitors%20%26%20Displays",
  },
];

const SQUARE_OFFERS = [
  {
    id: "sq-1",
    src: "/images/banners/sq-offer-1.jpg",
    alt: "HP Victus Gaming 15 Winter Sale 13% Off",
    href: "/shop?category=Laptops%20%26%20Notebooks",
  },
  {
    id: "sq-2",
    src: "/images/banners/sq-offer-2.jpg",
    alt: "LG 24 inch 100Hz IPS Monitor 25% Off",
    href: "/shop?category=Monitors%20%26%20Displays",
  },
  {
    id: "sq-3",
    src: "/images/banners/sq-offer-3.jpg",
    alt: "Dell Business Desktop Complete Setup 17% Off",
    href: "/shop?category=Desktops%20%26%20All-in-Ones",
  },
  {
    id: "sq-4",
    src: "/images/banners/sq-offer-4.jpg",
    alt: "ASUS Vivobook 15 Thin & Light Laptop Offer",
    href: "/shop?category=Laptops%20%26%20Notebooks",
  },
];

export default function HomeBanners() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { addToCart } = useStore();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_POSTER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const featuredHighlights = [PRODUCTS[1], PRODUCTS[3], PRODUCTS[4], PRODUCTS[7]];

  return (
    <div className="bg-[#f5f7fa]">
      {/* 1. Top Announcement Ticker (Computech style) */}
      <div className="bg-[#0f172a] text-white border-t-2 border-red-600 overflow-hidden">
        <div className="py-1.5 flex items-center">
          <div className="animate-marquee text-[11px] font-bold tracking-wider uppercase text-slate-200">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-3 mx-6 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Large Side Banners + Wide Center Hero Carousel (exact proportional tracks: 620x1000 & 1400x875 -> equal height with zero cropping at any width) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4 pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.58fr_1fr] gap-3 xl:gap-4 items-stretch">
          {/* Left Large Side Banner (Desktop) */}
          <Link
            href="/shop?category=Laptops%20%26%20Notebooks"
            className="hidden lg:block group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition aspect-[620/1000]"
          >
            <img
              src="/images/banners/side-left-laptop.jpg"
              alt="Winter Tech Sale — Lenovo IdeaPad Slim 3 at ₹42,990"
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center Wide Interactive Hero Carousel */}
          <div
            className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#06152e] shadow-sm flex flex-col lg:block"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-full aspect-[1400/875]">
              {HERO_POSTER_SLIDES.map((slide, idx) => (
                <Link
                  key={slide.id}
                  href={slide.href}
                  aria-hidden={idx !== activeSlide}
                  tabIndex={idx === activeSlide ? 0 : -1}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    idx === activeSlide
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-contain object-center"
                  />
                </Link>
              ))}
            </div>

            {/* Controls: Static bar below image on mobile (<lg), floating bottom corner bar on desktop (>=lg) */}
            <div className="bg-[#06152e] lg:bg-transparent px-3 py-2 lg:p-0 lg:absolute lg:bottom-2.5 lg:inset-x-3 z-20 flex items-center justify-between lg:pointer-events-none">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs pointer-events-auto">
                {HERO_POSTER_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeSlide
                        ? "w-6 bg-red-500"
                        : "w-2 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) =>
                        (prev - 1 + HERO_POSTER_SLIDES.length) %
                        HERO_POSTER_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full bg-[#111827]/85 hover:bg-[#111827] border border-white/20 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % HERO_POSTER_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Large Side Banner (Desktop) */}
          <Link
            href="/shop?category=Monitors%20%26%20Displays"
            className="hidden lg:block group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition aspect-[620/1000]"
          >
            <img
              src="/images/banners/side-right-monitor.jpg"
              alt="Limited Time Offer — LG 24 inch FHD IPS Monitor at ₹8,999"
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Mobile/Tablet Side Banners Row */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <Link
              href="/shop?category=Laptops%20%26%20Notebooks"
              className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs"
            >
              <img
                src="/images/banners/side-left-laptop.jpg"
                alt="Winter Tech Sale — Lenovo IdeaPad Slim 3 at ₹42,990"
                className="w-full h-auto object-cover"
              />
            </Link>
            <Link
              href="/shop?category=Monitors%20%26%20Displays"
              className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs"
            >
              <img
                src="/images/banners/side-right-monitor.jpg"
                alt="Limited Time Offer — LG 24 inch FHD IPS Monitor at ₹8,999"
                className="w-full h-auto object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. 2-Column Horizontal Offer Banners (2 rows x 2 posters) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DUAL_POSTERS.map((banner) => (
            <Link
              key={banner.id}
              href={banner.href}
              className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition"
            >
              <img
                src={banner.src}
                alt={banner.alt}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Full-Width Spotlight Banner */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-5">
        <Link
          href="/shop"
          className="block group rounded-xl overflow-hidden border border-slate-200 bg-[#071b3d] shadow-sm hover:shadow-md transition"
        >
          <img
            src="/images/banners/full-width-spotlight.jpg"
            alt="Ready to Upgrade Your Workspace — Custom PCs, Laptops, Data Recovery & Office Rentals"
            className="hidden sm:block w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <img
            src="/images/banners/full-width-spotlight-mobile.jpg"
            alt="Ready to Upgrade Your Workspace — Custom PCs, Laptops, Data Recovery & Office Rentals"
            className="block sm:hidden w-full h-auto object-cover"
          />
        </Link>
      </section>

      {/* 5. 4-Column Square Offer Banners */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {SQUARE_OFFERS.map((offer) => (
            <Link
              key={offer.id}
              href={offer.href}
              className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition"
            >
              <img
                src={offer.src}
                alt={offer.alt}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Shop By Category Clean Icon Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] uppercase tracking-wide">
            Shop By Category
          </h2>
          <div className="w-14 h-0.5 bg-red-600 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SHOP_CATEGORY_TILES.map((tile) => {
            const Icon = CATEGORY_ICON_MAP[tile.iconKey];
            return (
              <Link
                key={tile.label}
                href={`/shop?category=${encodeURIComponent(tile.category)}`}
                className="group bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0b63e5] hover:shadow-sm transition flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-[#eef4ff] text-[#1e293b] group-hover:text-[#0b63e5] flex items-center justify-center mb-2.5 transition">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#111827] leading-tight">
                  {tile.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Featured Highlights Product Cards (Clean Retail Style) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] uppercase tracking-tight">
              Featured Highlights
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Top handpicked products &amp; seasonal price drops
            </p>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-extrabold text-red-600 hover:text-red-700 uppercase tracking-wide whitespace-nowrap"
          >
            View All &rsaquo;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredHighlights.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md hover:border-slate-300 transition flex flex-col relative"
            >
              {/* Top-left SALE tag */}
              <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                SALE
              </span>

              <div className="h-44 rounded-lg bg-[#f8fafc] flex items-center justify-center p-3 mb-3 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-36 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="font-semibold text-sm text-[#111827] line-clamp-2 min-h-[40px] mb-2">
                {product.name}
              </h3>

              <div className="mt-auto flex items-end justify-between gap-2 pt-2 border-t border-slate-100 mb-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Price
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-[#111827]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  &#10003; IN STOCK
                </span>
              </div>

              <button
                onClick={() => addToCart(product)}
                className="w-full py-2 rounded-lg bg-[#072452] hover:bg-[#0b63e5] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

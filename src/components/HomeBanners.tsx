"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Truck,
  HardDrive,
  Database,
  ShieldCheck,
  Laptop,
  LayoutGrid,
  Wrench,
  Cpu,
  Package,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  TICKER_ITEMS,
  HERO_SLIDES,
  DUAL_SERVICE_BANNERS,
  SQUARE_SERVICE_BANNERS,
  SERVICE_CATEGORY_TILES,
  FEATURED_SERVICES,
} from "@/data/homeBannersData";

const SERVICE_ICON_MAP = {
  truck: Truck,
  storage: HardDrive,
  database: Database,
  shield: ShieldCheck,
  laptop: Laptop,
  grid: LayoutGrid,
  wrench: Wrench,
  cpu: Cpu,
  package: Package,
};

export default function HomeBanners() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div className="bg-[#f8fafc]">
      {/* 1. Top Corporate Announcement Ticker */}
      <div className="bg-[#111215] text-neutral-200 border-b border-neutral-800 overflow-hidden">
        <div className="py-2 flex items-center">
          <div className="animate-marquee text-[11px] font-semibold tracking-wider uppercase">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-3 mx-6 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Full-Width Corporate Service Hero Carousel (Neutral Charcoal + Seamless Full-Bleed Image) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-5 pb-6">
        <div
          className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-[#111215] shadow-xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative w-full min-h-[380px] sm:min-h-[420px] lg:min-h-[440px]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeSlide}
                className={`absolute inset-0 bg-[#111215] transition-opacity duration-300 flex items-center ${
                  idx === activeSlide
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {/* Full-Bleed Right-Aligned Edge-to-Edge Image (Zero Box Model) */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, #111215 0%, rgba(17,18,21,0.92) 22%, rgba(17,18,21,0.45) 55%, rgba(17,18,21,0.08) 100%)",
                    }}
                  />
                </div>

                {/* Mobile/Tablet Subtle Full-Bleed Background */}
                <div className="lg:hidden absolute inset-0 pointer-events-none">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#111215] via-[#111215]/85 to-[#111215]/50" />
                </div>

                <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 pt-7 pb-16">
                  <div className="max-w-xl lg:max-w-[54%] space-y-3.5 text-white">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-block px-3 py-1 rounded bg-white text-[#111215] text-[11px] font-extrabold uppercase tracking-wider">
                        {slide.tag}
                      </span>
                      <span className="text-xs font-medium text-neutral-300 uppercase tracking-wider">
                        {slide.eyebrow}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
                      {slide.title}{" "}
                      <span className="text-neutral-300 block sm:inline">
                        {slide.highlight}
                      </span>
                    </h2>

                    <p className="text-xs sm:text-sm lg:text-[15px] text-neutral-300 max-w-xl leading-relaxed">
                      {slide.subtitle}
                    </p>

                    <ul className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-xl">
                      {slide.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-neutral-200 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-neutral-200 text-[#111215] text-xs sm:text-sm font-extrabold tracking-wide shadow-sm transition whitespace-nowrap"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={slide.secondaryHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold tracking-wide transition whitespace-nowrap"
                      >
                        <span>{slide.secondaryLabel}</span>
                      </Link>
                      <span className="hidden xl:inline-block text-xs text-neutral-400 font-medium pl-1">
                        {slide.offerNote}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Controls Bar */}
          <div className="absolute bottom-4 inset-x-6 sm:inset-x-10 lg:inset-x-12 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/15 pointer-events-auto">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? "w-7 bg-white"
                      : "w-2 bg-neutral-500 hover:bg-neutral-300"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) =>
                      (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous slide"
                className="w-8 h-8 rounded-lg bg-black/70 hover:bg-black border border-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Next slide"
                className="w-8 h-8 rounded-lg bg-white hover:bg-neutral-200 text-[#111215] flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Unified 01–08 Corporate Service Cards (4 columns x 2 rows, identical sizing) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a] uppercase tracking-wide">
            EXPLORE SERVICE
          </h2>
          <div className="w-14 h-0.5 bg-[#0b63e5] mx-auto mt-2" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...DUAL_SERVICE_BANNERS, ...SQUARE_SERVICE_BANNERS].map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md hover:border-[#0b63e5] transition p-4 sm:p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[#0b63e5] text-[10px] font-bold uppercase tracking-wider">
                  {card.badge}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0f1e3a] leading-tight">
                  {card.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                  {card.subtitle}
                </p>
              </div>
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0b63e5] group-hover:gap-2 transition-all">
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Our Services Clean Icon Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a] uppercase tracking-wide">
            Explore Services By Category
          </h2>
          <div className="w-14 h-0.5 bg-[#0b63e5] mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SERVICE_CATEGORY_TILES.map((tile) => {
            const Icon = SERVICE_ICON_MAP[tile.iconKey];
            return (
              <Link
                key={tile.label}
                href={tile.href}
                className="group bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0b63e5] hover:shadow-sm transition flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-[#eef4ff] text-[#1e293b] group-hover:text-[#0b63e5] flex items-center justify-center mb-2.5 transition">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#0f1e3a] leading-tight">
                  {tile.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Featured Services Cards */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a] uppercase tracking-tight">
              Featured IT Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Dedicated doorstep, AMC, rental &amp; recovery solutions
            </p>
          </div>
          <Link
            href="/services"
            className="text-xs sm:text-sm font-bold text-[#0b63e5] hover:underline uppercase tracking-wide whitespace-nowrap"
          >
            View All &rsaquo;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="group bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md hover:border-slate-300 transition flex flex-col relative"
            >
              <span className="inline-block self-start px-2.5 py-0.5 rounded bg-slate-100 text-[#0b63e5] text-[10px] font-bold uppercase tracking-wider mb-3">
                {svc.tag}
              </span>

              <div className="h-40 rounded-lg bg-slate-50 overflow-hidden mb-3 border border-slate-100">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="font-bold text-sm text-[#0f1e3a] line-clamp-2 mb-1">
                {svc.title}
              </h3>
              <p className="text-xs text-slate-600 mb-3 flex-1">
                {svc.subtitle}
              </p>

              <div className="mt-auto flex items-end justify-between gap-2 pt-2.5 border-t border-slate-100 mb-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {svc.priceLabel}
                  </div>
                  <div className="text-sm font-extrabold text-[#0f1e3a]">
                    {svc.priceValue}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                  <CheckCircle2 className="w-3 h-3 text-[#0b63e5]" />
                  {svc.statusBadge}
                </span>
              </div>

              <Link
                href={svc.href}
                className="w-full py-2 rounded-lg bg-[#09152b] hover:bg-[#0b63e5] text-white text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <span>{svc.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

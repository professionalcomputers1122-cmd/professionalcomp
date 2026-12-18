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
  MapPin,
  ArrowRight,
  CheckCircle2,
  Phone,
} from "lucide-react";
import {
  TICKER_ITEMS,
  HERO_SLIDES,
  DUAL_SERVICE_BANNERS,
  SQUARE_SERVICE_BANNERS,
  SERVICE_CATEGORY_TILES,
  FEATURED_SERVICES,
} from "@/data/homeBannersData";
import { COMPANY_INFO } from "@/data/mockData";

const SERVICE_ICON_MAP = {
  truck: Truck,
  storage: HardDrive,
  database: Database,
  shield: ShieldCheck,
  laptop: Laptop,
  grid: LayoutGrid,
  wrench: Wrench,
  mapPin: MapPin,
};

const TAG_COLORS = {
  red: "bg-red-600 text-white",
  amber: "bg-amber-400 text-[#0f172a]",
  emerald: "bg-emerald-400 text-[#052e16]",
  blue: "bg-sky-400 text-[#082f49]",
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
    <div className="bg-[#f5f7fa]">
      {/* 1. Top Announcement Ticker */}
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

      {/* 2. Full-Width Service Hero Carousel (Side banners removed for wide spacious presentation) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-4 pb-5">
        <div
          className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#06152e] shadow-lg"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative w-full min-h-[380px] sm:min-h-[420px] lg:min-h-[440px]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeSlide}
                className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient} transition-opacity duration-300 flex items-center ${
                  idx === activeSlide
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center w-full h-full px-6 sm:px-10 lg:px-12 pt-7 pb-16">
                  <div className="lg:col-span-7 space-y-3 text-white z-10">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-block px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider ${TAG_COLORS[slide.tagAccent]}`}
                      >
                        {slide.tag}
                      </span>
                      <span className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        {slide.eyebrow}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight">
                      {slide.title}{" "}
                      <span className="text-sky-300 block sm:inline">
                        {slide.highlight}
                      </span>
                    </h2>

                    <p className="text-xs sm:text-sm lg:text-[15px] text-blue-100 max-w-2xl leading-relaxed">
                      {slide.subtitle}
                    </p>

                    <ul className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 max-w-2xl">
                      {slide.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-blue-50 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md transition whitespace-nowrap"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={slide.secondaryHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wide transition whitespace-nowrap"
                      >
                        <span>{slide.secondaryLabel}</span>
                      </Link>
                      <span className="hidden xl:inline-block text-xs text-blue-200/90 font-medium pl-2">
                        {slide.offerNote}
                      </span>
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-5">
                    <div className="w-full h-[300px] xl:h-[330px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#071f46]">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Navigation Bar — Dedicated 56px bottom padding clears all slide content */}
          <div className="absolute bottom-3.5 inset-x-6 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-xs pointer-events-auto">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? "w-7 bg-red-500"
                      : "w-2 bg-white/60 hover:bg-white"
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
                className="w-9 h-9 rounded-full bg-[#111827]/85 hover:bg-[#111827] border border-white/20 text-white flex items-center justify-center shadow-md transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-md transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 2-Column Horizontal Service Banners (2 rows x 2 posters) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DUAL_SERVICE_BANNERS.map((banner) => (
            <Link
              key={banner.id}
              href={banner.href}
              className={`group rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-r ${banner.gradient} text-white shadow-xs hover:shadow-md transition p-5 sm:p-6 flex items-center justify-between gap-4`}
            >
              <div className="space-y-2 flex-1">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${banner.badgeBg}`}
                >
                  {banner.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                  {banner.title}
                </h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  {banner.subtitle}
                </p>
                <div className="text-xs font-extrabold text-amber-300">
                  {banner.highlightText}
                </div>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#072452] group-hover:bg-blue-50 text-xs font-extrabold transition">
                    <span>{banner.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <div className="w-28 sm:w-36 h-28 sm:h-32 rounded-xl overflow-hidden border border-white/20 bg-white shrink-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Full-Width Spotlight Service Banner */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-5">
        <div className="rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-r from-[#061838] via-[#0b3578] to-[#0b63e5] text-white shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-block px-3 py-0.5 rounded bg-amber-400 text-[#0f172a] text-[10px] font-extrabold uppercase tracking-wider">
              DOORSTEP REPAIR &bull; DATA RECOVERY &bull; AMC &bull; RENTALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Complete IT Support Under One Roof
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-2xl">
              Need urgent laptop repair, data recovery, business AMC, or team rentals? Connect with our certified specialists today.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/book-doorstep"
              className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow transition"
            >
              Book Doorstep Service &rsaquo;
            </Link>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-white text-[#072452] hover:bg-blue-50 text-xs sm:text-sm font-extrabold transition"
            >
              <Phone className="w-4 h-4 text-[#0b63e5]" />
              <span>Call {COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. 4-Column Square Service Banners */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {SQUARE_SERVICE_BANNERS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-b ${card.gradient} text-white shadow-xs hover:shadow-md transition p-4 sm:p-5 flex flex-col justify-between gap-3`}
            >
              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded bg-white/15 text-blue-100 text-[10px] font-extrabold uppercase tracking-wider">
                  {card.badge}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold leading-tight">
                  {card.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-blue-100">
                  {card.subtitle}
                </p>
              </div>
              <div className="h-24 sm:h-28 rounded-lg overflow-hidden border border-white/20 bg-white">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-300 group-hover:gap-2 transition-all">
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
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] uppercase tracking-wide">
            Explore Services By Category
          </h2>
          <div className="w-14 h-0.5 bg-red-600 mx-auto mt-2" />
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
                <span className="text-xs font-bold text-[#111827] leading-tight">
                  {tile.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Featured Services Cards (exact 4-card clean layout, services instead of laptop sales) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] uppercase tracking-tight">
              Featured IT Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Dedicated doorstep, AMC, rental &amp; recovery solutions
            </p>
          </div>
          <Link
            href="/services"
            className="text-xs sm:text-sm font-extrabold text-red-600 hover:text-red-700 uppercase tracking-wide whitespace-nowrap"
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
              <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded bg-[#0b63e5] text-white text-[10px] font-extrabold uppercase tracking-wider">
                {svc.tag}
              </span>

              <div className="h-44 rounded-lg bg-[#f8fafc] overflow-hidden mb-3">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="font-bold text-sm text-[#111827] line-clamp-2 mb-1">
                {svc.title}
              </h3>
              <p className="text-xs text-slate-500 mb-3 flex-1">
                {svc.subtitle}
              </p>

              <div className="mt-auto flex items-end justify-between gap-2 pt-2 border-t border-slate-100 mb-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {svc.priceLabel}
                  </div>
                  <div className="text-sm font-extrabold text-[#111827]">
                    {svc.priceValue}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  {svc.statusBadge}
                </span>
              </div>

              <Link
                href={svc.href}
                className="w-full py-2 rounded-lg bg-[#072452] hover:bg-[#0b63e5] text-white text-xs font-bold flex items-center justify-center gap-2 transition"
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

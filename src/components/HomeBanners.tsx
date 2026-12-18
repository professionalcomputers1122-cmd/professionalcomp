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

      {/* 2. Large Side Banners + Wide Center Hero Carousel (exact proportional tracks) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4 pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.58fr_1fr] gap-3 xl:gap-4 items-stretch">
          {/* Left Large Side Service Banner (Desktop) */}
          <Link
            href="/book-doorstep"
            className="hidden lg:flex flex-col justify-between group rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-b from-[#eef4ff] via-white to-[#e6f0ff] shadow-xs hover:shadow-md transition aspect-[620/1000] p-4"
          >
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
                30–40 Mins ETA
              </span>
              <div className="text-[11px] font-bold text-[#0b63e5] uppercase tracking-wide">
                Doorstep IT Support
              </div>
              <h3 className="text-lg xl:text-xl font-extrabold text-[#0f1e3a] leading-tight">
                Laptop &amp; PC Service at Home
              </h3>
              <p className="text-[11px] text-[#4b5e7c] leading-snug">
                Screen, Battery, SSD &amp; OS Optimization
              </p>
            </div>

            <div className="my-2 rounded-xl overflow-hidden border border-[#dce6f7] bg-white">
              <img
                src="/images/doorstep-illustration.jpg"
                alt="Doorstep technician IT support"
                className="w-full h-36 xl:h-40 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="rounded-xl bg-[#072452] text-white p-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] text-blue-200 font-semibold">
                  Live Tracking
                </div>
                <div className="text-sm font-extrabold">Fast Visit</div>
              </div>
              <span className="px-2.5 py-1.5 rounded-lg bg-[#0b63e5] group-hover:bg-blue-500 text-white text-[11px] font-extrabold whitespace-nowrap">
                Book Now &rsaquo;
              </span>
            </div>
          </Link>

          {/* Center Wide Interactive Service Carousel */}
          <div
            className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#06152e] shadow-sm flex flex-col lg:block"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-full min-h-[300px] sm:min-h-[340px] lg:aspect-[1400/875]">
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
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center w-full h-full px-5 sm:px-7 py-4 pb-12">
                    <div className="sm:col-span-7 space-y-1.5 sm:space-y-2 text-white z-10">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${TAG_COLORS[slide.tagAccent]}`}
                      >
                        {slide.tag}
                      </span>
                      <div className="text-[11px] font-semibold text-blue-200 uppercase tracking-wider">
                        {slide.eyebrow}
                      </div>
                      <h2 className="text-xl sm:text-2xl xl:text-[32px] font-extrabold leading-[1.12]">
                        {slide.title}{" "}
                        <span className="block text-sky-300">{slide.highlight}</span>
                      </h2>
                      <p className="text-xs sm:text-[13px] text-blue-100 max-w-md leading-snug line-clamp-2">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Link
                          href={slide.ctaHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-extrabold uppercase tracking-wide shadow transition whitespace-nowrap"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={slide.secondaryHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[11px] font-bold uppercase tracking-wide transition whitespace-nowrap"
                        >
                          <span>{slide.secondaryLabel}</span>
                        </Link>
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-blue-200/90 font-medium">
                        {slide.offerNote}
                      </div>
                    </div>

                    <div className="hidden sm:block sm:col-span-5 h-full max-h-[270px]">
                      <div className="w-full h-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-white/5">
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

            {/* Controls: Static bar below on mobile (<lg), floating bottom corner bar on desktop (>=lg) */}
            <div className="bg-[#06152e] lg:bg-transparent px-3 py-2 lg:p-0 lg:absolute lg:bottom-2.5 lg:inset-x-3 z-20 flex items-center justify-between lg:pointer-events-none">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs pointer-events-auto">
                {HERO_SLIDES.map((s, idx) => (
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
                        (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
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
                    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Large Side Service Banner (Desktop) */}
          <Link
            href="/amc"
            className="hidden lg:flex flex-col justify-between group rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-b from-[#072452] via-[#0a3575] to-[#0b4fb5] text-white shadow-xs hover:shadow-md transition aspect-[620/1000] p-4"
          >
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded bg-amber-400 text-[#0f172a] text-[10px] font-extrabold uppercase tracking-wider">
                Most Popular
              </span>
              <div className="text-[11px] font-bold text-blue-200 uppercase tracking-wide">
                Annual Maintenance
              </div>
              <h3 className="text-lg xl:text-xl font-extrabold leading-tight">
                AMC &amp; Office Care Plans
              </h3>
              <p className="text-[11px] text-blue-100 leading-snug">
                Preventive Checkups • 4-Hr Priority SLA
              </p>
            </div>

            <div className="my-2 rounded-xl overflow-hidden border border-white/20 bg-white">
              <img
                src="/images/tech-desktop-repair.jpg"
                alt="Annual maintenance contract desktop care"
                className="w-full h-36 xl:h-40 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="rounded-xl bg-white/10 border border-white/20 p-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] text-blue-200 font-semibold">
                  Starts At
                </div>
                <div className="text-sm font-extrabold">₹2,999 / Yr</div>
              </div>
              <span className="px-2.5 py-1.5 rounded-lg bg-amber-400 group-hover:bg-amber-300 text-[#0f172a] text-[11px] font-extrabold whitespace-nowrap">
                View Plans &rsaquo;
              </span>
            </div>
          </Link>

          {/* Mobile/Tablet Side Service Cards */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <Link
              href="/book-doorstep"
              className="rounded-xl overflow-hidden border border-slate-200 bg-white p-3.5 shadow-xs flex flex-col justify-between gap-2"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-emerald-500 text-white text-[9px] font-extrabold uppercase">
                  30–40 Mins ETA
                </span>
                <h3 className="text-sm font-extrabold text-[#0f1e3a] mt-1">
                  Doorstep Service
                </h3>
              </div>
              <span className="text-xs font-bold text-[#0b63e5]">
                Book Now &rarr;
              </span>
            </Link>
            <Link
              href="/amc"
              className="rounded-xl overflow-hidden border border-slate-200 bg-[#072452] text-white p-3.5 shadow-xs flex flex-col justify-between gap-2"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-amber-400 text-[#0f172a] text-[9px] font-extrabold uppercase">
                  From ₹2,999/Yr
                </span>
                <h3 className="text-sm font-extrabold mt-1">
                  AMC Care Plans
                </h3>
              </div>
              <span className="text-xs font-bold text-blue-200">
                View Plans &rarr;
              </span>
            </Link>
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

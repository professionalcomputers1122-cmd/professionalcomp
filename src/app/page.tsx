"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Headphones,
  Clock,
  Receipt,
  PackageCheck,
  HeartHandshake,
  Lock,
  UserCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";
import HomeBanners from "@/components/HomeBanners";
import HowItWorksSection from "@/components/HowItWorksSection";
import HomeShopSection from "@/components/HomeShopSection";
import {
  GoogleProfileReviewsSection,
  HomeFaqSection,
} from "@/components/HomeReviewsFaq";

const WHY_CHOOSE_PILLARS = [
  {
    Icon: Clock,
    title: "Same Day Service & Replacement",
    desc: "Fast diagnostics, same-day repairs, and quick part replacements.",
  },
  {
    Icon: Truck,
    title: "Courier & Local Pickups Available",
    desc: "Flexible doorstep technician visits plus local and courier pickups.",
  },
  {
    Icon: Receipt,
    title: "Transparent Pricing",
    desc: "Clear upfront estimates before work starts — No Hidden Charges.",
  },
  {
    Icon: ShieldCheck,
    title: "Warranty Coverage Provided",
    desc: "Reliable protection with Service Also Covered Warranty.",
  },
  {
    Icon: HeartHandshake,
    title: "Friendly Customer Service",
    desc: "Polite, approachable engineers supporting every step clearly.",
  },
  {
    Icon: PackageCheck,
    title: "OEM High-Quality Replacement Parts",
    desc: "Dependable OEM spares engineered for exact fit and durability.",
  },
  {
    Icon: Lock,
    title: "Assured Data Security & Privacy",
    desc: "Strict confidentiality keeping your personal and work files safe.",
  },
  {
    Icon: UserCheck,
    title: "Certified Technicians at Your Service",
    desc: "Trained hardware, software & recovery specialists at your call.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f5f7fa]">
      {/* 1. Ticker + Hero Banner Carousel + Brand Logo Marquee + EXPLORE SERVICE (01-08) */}
      <HomeBanners />

      {/* 2. How It Works — Simple 4-Step Service Flow Above Shop */}
      <HowItWorksSection />

      {/* 3. Single-Row Shop Products (4 Featured Items) */}
      <HomeShopSection />

      {/* 4. Why Choose Professional Computers — 8 Core Pillars */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
              Why Choose <span className="text-[#0b63e5]">Professional Computers</span>
            </h2>
            <p className="text-sm text-[#4b5e7c] mt-1">
              Trusted IT service, OEM parts &amp; customer-first care backed by 1,500+ happy customers
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 rounded-2xl bg-white border border-[#d6e4fb] shadow-xs text-xs font-bold text-[#0f1e3a] w-fit">
            <span>1,500+ Happy Customers</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="inline-flex items-center gap-1.5">
              <GoogleLogo className="w-4 h-4 shrink-0" />
              <span>5/5</span>
              <GoogleStars count={5} />
              <span className="text-[#4b5e7c] font-semibold">Google Reviews</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_CHOOSE_PILLARS.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow flex items-start gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-[#0f1e3a]">{title}</h3>
                <p className="text-xs text-[#4b5e7c] leading-relaxed mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Google Reviews — Professional Computers (Jaya Nagar, Tiruvallur) */}
      <GoogleProfileReviewsSection />

      {/* 6. Simple & Useful FAQ Section (3 Questions) */}
      <HomeFaqSection />

      {/* 7. Bottom CTA Strip */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-14">
        <div className="navy-gradient rounded-2xl p-6 sm:p-8 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold">Need Immediate IT Support?</h3>
              <p className="text-sm text-blue-100">
                Serving {COMPANY_INFO.area} &bull; {COMPANY_INFO.hours}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/book-doorstep"
              className="px-6 py-3 rounded-full bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm transition"
            >
              Book Doorstep Visit &rarr;
            </Link>
            <Link
              href="/track-service"
              className="px-6 py-3 rounded-full bg-blue-500/20 hover:bg-blue-500/30 border border-white/30 text-white font-bold text-sm transition"
            >
              Track Ticket
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

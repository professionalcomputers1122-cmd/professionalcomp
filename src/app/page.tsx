"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Headphones,
  Award,
  Clock,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";
import HomeBanners from "@/components/HomeBanners";
import HomeShopSection from "@/components/HomeShopSection";

export default function HomePage() {
  return (
    <div className="bg-[#f5f7fa]">
      {/* Exact Banner Layout — Updated to Showcase Services */}
      <HomeBanners />

      {/* Featured Shop Products & Genuine Spares on Home Page */}
      <HomeShopSection />

      {/* Why Choose Us — 4-Pillar Trust Row */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
              Why Choose <span className="text-[#0b63e5]">Professional Computers</span>
            </h2>
            <p className="text-sm text-[#4b5e7c] mt-1">
              Trusted IT support, transparent pricing &amp; rapid service backed by 1,500+ happy customers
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
          {[
            {
              Icon: Truck,
              title: "30–40 Mins Doorstep ETA",
              desc: "Rapid certified technician dispatch in serviceable pincodes with live tracking.",
            },
            {
              Icon: ShieldCheck,
              title: "100% Genuine Parts",
              desc: "Official warranty components, NVMe SSDs & transparent pricing.",
            },
            {
              Icon: Clock,
              title: "Live Ticket Tracking",
              desc: "Real-time repair milestones from diagnosis to quality check.",
            },
            {
              Icon: Award,
              title: "AMC & Business Rentals",
              desc: "Dedicated office maintenance, rentals & priority SLA care.",
            },
          ].map(({ Icon, title, desc }) => (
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

      {/* Bottom CTA Strip */}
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

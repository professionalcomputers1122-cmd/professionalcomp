"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Headphones,
  Lock,
  Settings,
  Laptop,
  Handshake,
  ArrowRight,
  Wrench,
  Cpu,
  FileText,
  Award,
  Clock,
  ShoppingCart,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";
import HomeBanners from "@/components/HomeBanners";
import HomeShopSection from "@/components/HomeShopSection";

export default function HomePage() {
  const homeServices = [
    {
      title: "Book Door Step",
      desc: "Certified technician support at your doorstep",
      cta: "Book Now",
      href: "/book-doorstep",
      icon: Truck,
    },
    {
      title: "IT Services",
      desc: "Data recovery, backup & Microsoft 365 care",
      cta: "View Services",
      href: "/services",
      icon: Wrench,
    },
    {
      title: "AMC",
      desc: "Annual Maintenance for worry-free IT",
      cta: "View Plans",
      href: "/amc",
      icon: ShieldCheck,
    },
    {
      title: "Rental",
      desc: "Rent laptops & desktops for your needs",
      cta: "Book Rental",
      href: "/rental",
      icon: Laptop,
    },
    {
      title: "System Upgrades",
      desc: "GPU, RAM, SSD & software upgrades",
      cta: "Explore Now",
      href: "/shop?category=Components",
      icon: Cpu,
    },
    {
      title: "Shop",
      desc: "Genuine laptops, desktops & upgrades",
      cta: "Visit Shop",
      href: "/shop",
      icon: ShoppingCart,
    },
    {
      title: "Blog",
      desc: "Tech tips, updates & expert advice",
      cta: "Read Blog",
      href: "/blog",
      icon: FileText,
    },
  ];

  return (
    <div className="bg-[#f5f7fa]">
      {/* Exact Banner Layout — Updated to Showcase Services */}
      <HomeBanners />

      {/* Featured Shop Products & Genuine Spares on Home Page */}
      <HomeShopSection />

      {/* 6-Item Feature Strip */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { Icon: Truck, label: "Fast Door-Step Service" },
            { Icon: Headphones, label: "Expert Support 24/7" },
            { Icon: Lock, label: "Data Security Guaranteed" },
            { Icon: Settings, label: "Flexible AMC Plans" },
            { Icon: Laptop, label: "Laptop & Desktop Rental" },
            { Icon: Handshake, label: "Trusted by Businesses" },
          ].map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-2 py-1 lg:border-r last:border-r-0 border-[#e7eef9]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#eef4ff] flex items-center justify-center text-[#0b63e5] shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs sm:text-[13px] font-bold text-[#15284b] leading-snug">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Our Services 7-Card Showcase */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
              Our <span className="text-[#0b63e5]">Services</span>
            </h2>
            <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
          </div>
          <p className="text-sm text-[#4b5e7c] mt-1.5">
            Complete IT solutions under one roof
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {homeServices.map((item) => {
            const IconComp = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-white rounded-2xl border border-[#dce6f7] p-4 card-shadow hover:border-[#0b63e5] hover:-translate-y-1 transition flex flex-col items-center text-center group"
              >
                <div className="h-20 w-full flex items-center justify-center mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#eef4ff] group-hover:bg-[#0b63e5] text-[#0b63e5] group-hover:text-white flex items-center justify-center transition">
                    <IconComp className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="font-bold text-base text-[#0f1e3a] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4b5e7c] leading-relaxed mb-4 flex-1">
                  {item.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0b63e5] group-hover:gap-2 transition-all">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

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

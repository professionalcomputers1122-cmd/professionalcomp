"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ShoppingCart,
  CalendarCheck,
  Truck,
  Headphones,
  Lock,
  Settings,
  Laptop,
  Handshake,
  CheckCircle2,
  ArrowRight,
  Wrench,
  MapPin,
  FileText,
  HardDrive,
  Database,
  LayoutGrid,
  Award,
  Clock,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";

export default function HomePage() {
  const quickServices = [
    {
      title: "Book Door Step",
      desc: "Certified technician support at your home or office",
      cta: "Book Now",
      href: "/book-doorstep",
      icon: Truck,
    },
    {
      title: "IT Services",
      desc: "Data recovery, Microsoft 365 & managed IT care",
      cta: "Explore Services",
      href: "/services",
      icon: Wrench,
    },
    {
      title: "AMC Plans",
      desc: "Annual maintenance contracts for zero downtime",
      cta: "View Plans",
      href: "/amc",
      icon: ShieldCheck,
    },
    {
      title: "Device Rental",
      desc: "Flexible monthly laptop & desktop rentals",
      cta: "Book Rental",
      href: "/rental",
      icon: Laptop,
    },
    {
      title: "Track Service",
      desc: "Check real-time repair milestones by ticket ID",
      cta: "Track Now",
      href: "/track-service",
      icon: MapPin,
    },
    {
      title: "Hardware Shop",
      desc: "Genuine business laptops, desktops & upgrades",
      cta: "Visit Shop",
      href: "/shop",
      icon: ShoppingCart,
    },
    {
      title: "Tech Blog",
      desc: "IT security guides, maintenance tips & updates",
      cta: "Read Blog",
      href: "/blog",
      icon: FileText,
    },
  ];

  const detailedServicesShowcase = [
    {
      number: "01",
      badge: "30–40 Mins ETA",
      title: "Doorstep Laptop & Desktop Service",
      description:
        "Skip carrying your device to a workshop. Our certified IT technicians arrive at your doorstep for laptop repairs, NVMe SSD & RAM upgrades, thermal servicing, and OS optimization.",
      highlights: [
        "Fast doorstep diagnosis & transparent upfront quote",
        "Genuine replacement screens, batteries, keyboards & SSDs",
        "Online ticket tracking & service warranty included",
      ],
      ctaLabel: "Book Doorstep Service",
      ctaHref: "/book-doorstep",
      secondaryLabel: "Check Pincode Availability",
      secondaryHref: "/book-doorstep",
      image: "/images/tech-laptop-repair.jpg",
      imageAlt: "IT technician servicing laptop at customer doorstep",
      Icon: Truck,
    },
    {
      number: "02",
      badge: "Sector-Level Care",
      title: "Data Recovery & Backup Protection",
      description:
        "Recover accidentally deleted files, formatted partitions, and failing HDD, SSD, RAID, or NAS drives—and protect your business with automated cloud and local backup setups.",
      highlights: [
        "Safe recovery from HDD, NVMe SSD, USB & RAID arrays",
        "Encrypted backup strategies against ransomware & drive failure",
        "Strict data privacy & confidentiality handling",
      ],
      ctaLabel: "Request Data Recovery",
      ctaHref: "/book-doorstep?service=Data%20Recovery",
      secondaryLabel: "All IT Services",
      secondaryHref: "/services",
      image: "/images/doorstep-illustration.jpg",
      imageAlt: "Data recovery and doorstep protection service",
      Icon: HardDrive,
    },
    {
      number: "03",
      badge: "Plans from ₹2,999 / Year",
      title: "Annual Maintenance Contracts (AMC)",
      description:
        "Keep every computer, workstation, and office network running without unexpected downtime. Choose Basic, Standard, Premium, or Enterprise SLA coverage.",
      highlights: [
        "Scheduled preventive health checks & thermal cleaning",
        "Priority 2-hr to 4-hr remote & onsite response",
        "Annual performance & hardware health reporting",
      ],
      ctaLabel: "View AMC Plans",
      ctaHref: "/amc",
      secondaryLabel: "Compare Plans",
      secondaryHref: "/amc#amc-plans",
      image: "/images/tech-desktop-repair.jpg",
      imageAlt: "Preventive desktop maintenance under AMC plan",
      Icon: ShieldCheck,
    },
    {
      number: "04",
      badge: "From ₹799 / Month",
      title: "Laptop & Desktop Rental Solutions",
      description:
        "Scale your team, training batch, or short-term project without heavy upfront hardware costs. Business-ready Core i5 & Core i7 laptops and complete desktop setups ready to deploy.",
      highlights: [
        "Flexible monthly tenure with zero large capital lock-in",
        "Full technical support & maintenance included",
        "Easy hardware upgrades or swap-outs as your team grows",
      ],
      ctaLabel: "Explore Rental Plans",
      ctaHref: "/rental",
      secondaryLabel: "Book Business Rental",
      secondaryHref: "/rental#rental-plans",
      image: "/images/hero-devices.jpg",
      imageAlt: "Laptop and desktop setups available for monthly rental",
      Icon: Laptop,
    },
    {
      number: "05",
      badge: "Cloud & SMB Ready",
      title: "Managed IT & Microsoft 365 Solutions",
      description:
        "Empower your business with Microsoft 365 (Business Email, Teams, SharePoint), Wi-Fi & firewall security, endpoint protection, and proactive IT administration.",
      highlights: [
        "Seamless Microsoft 365 migration, licensing & MFA security",
        "Office networking, Wi-Fi 6 & shared printer setup",
        "Dedicated remote helpdesk for startups & growing teams",
      ],
      ctaLabel: "Explore Managed IT",
      ctaHref: "/services",
      secondaryLabel: "Book IT Consultation",
      secondaryHref: "/book-doorstep?service=Microsoft%20365%20Setup",
      image: "/images/product-desktop-bundle.jpg",
      imageAlt: "Managed office workstation and IT infrastructure",
      Icon: LayoutGrid,
    },
    {
      number: "06",
      badge: "Live Updates",
      title: "Real-Time Service Tracking & Customer Portal",
      description:
        "Never wonder about your repair status. Enter your simple numeric ticket ID to watch every milestone from Request Received and Diagnosis to Quality Check and Delivery.",
      highlights: [
        "5-step transparent repair progress timeline",
        "Assigned technician name, contact & diagnostic notes",
        "All service tickets, orders & AMC info in one Customer Dashboard",
      ],
      ctaLabel: "Track Your Service",
      ctaHref: "/track-service",
      secondaryLabel: "Open Customer Dashboard",
      secondaryHref: "/dashboard",
      image: "/images/product-monitor.jpg",
      imageAlt: "Service tracking and customer portal dashboard",
      Icon: Database,
    },
  ];

  return (
    <div className="bg-[#f4f7fc]">
      {/* Hero Banner */}
      <section className="hero-gradient relative overflow-hidden border-b border-[#dde8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-5 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#d6e4fb] text-xs font-semibold text-[#1d3969] shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#0b63e5]" />
                <span>Trusted IT Partner – Worldwide</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[46px] font-extrabold text-[#0f1e3a] leading-[1.12] tracking-tight">
                Your Complete{" "}
                <span className="text-[#0b63e5] block">IT Solutions Partner</span>
              </h1>

              <p className="text-base sm:text-lg font-semibold text-[#1b3158]">
                Service &bull; Support &bull; AMC &bull; Rental &bull; Grow
              </p>

              <p className="text-sm sm:text-[15px] text-[#4b5e7c] max-w-md leading-relaxed">
                From doorstep repairs and data recovery to annual maintenance plans and business rentals, we keep your systems running reliably.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/book-doorstep"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Door Step Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#eef4ff] text-[#0f1e3a] border border-[#c7daf8] font-semibold text-sm shadow-xs transition"
                >
                  <Wrench className="w-4 h-4 text-[#0b63e5]" />
                  <span>View All Services</span>
                </Link>
              </div>

              <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2 rounded-2xl bg-white/90 border border-[#d6e4fb] shadow-xs text-xs font-bold text-[#0f1e3a]">
                <span>1,500+ Happy Customers</span>
                <span className="text-slate-300">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <GoogleLogo className="w-4 h-4 shrink-0" />
                  <span>5/5</span>
                  <GoogleStars count={5} />
                  <span className="text-[#4b5e7c] font-semibold">Google Reviews</span>
                </span>
              </div>
            </div>

            {/* Center Visual */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-white/80 bg-white">
                <img
                  src="/images/tech-laptop-repair.jpg"
                  alt="Certified IT engineer providing laptop and desktop support"
                  className="w-full h-[270px] sm:h-[330px] object-cover"
                />
              </div>
            </div>

            {/* Right Script Accent & Trust Points */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-start justify-between gap-4">
              <div className="font-script text-2xl sm:text-3xl text-[#0b63e5] leading-tight -rotate-3">
                Smart Solutions.
                <span className="block underline decoration-blue-400/70 underline-offset-4">
                  Better Tomorrow.
                </span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0" />
                  <span>Expert Support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0" />
                  <span>Fast Doorstep ETA</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0" />
                  <span>Secure &amp; Reliable</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Floating 6-Item Feature Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl card-shadow border border-[#dce6f7] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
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

      {/* Quick 7-Card Solutions Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6">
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
          {quickServices.map((item) => {
            const IconComp = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-white rounded-2xl border border-[#dce6f7] p-4 card-shadow hover:border-[#0b63e5] hover:-translate-y-1 transition flex flex-col items-center text-center group"
              >
                <div className="h-16 w-full flex items-center justify-center mb-3">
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

      {/* One-by-One Detailed Service Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-xs font-bold mb-2">
              Service Showcase
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
              Explore Each Service{" "}
              <span className="text-[#0b63e5]">One by One</span>
            </h2>
            <p className="text-sm text-[#4b5e7c] mt-1">
              Dedicated IT solutions tailored for home users, professionals, and growing businesses
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b63e5] hover:underline shrink-0"
          >
            <span>See All 9 IT Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-6">
          {detailedServicesShowcase.map((service, index) => {
            const Icon = service.Icon;
            const imageFirst = index % 2 === 1;
            return (
              <div
                key={service.number}
                className="bg-white rounded-3xl border border-[#dce6f7] p-5 sm:p-8 card-shadow hover:border-[#0b63e5]/60 transition"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="rounded-2xl overflow-hidden border border-[#e3ecfa] bg-[#f8fbff] shadow-sm">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-56 sm:h-64 object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#072452] text-white text-xs font-extrabold">
                        <span>{service.number}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-xs font-bold">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{service.badge}</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a]">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#4b5e7c] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                      {service.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={service.ctaHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs sm:text-sm font-bold shadow-sm transition"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={service.secondaryHref}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c7daf8] hover:bg-[#eef4ff] text-[#0f1e3a] text-xs sm:text-sm font-bold transition"
                      >
                        <span>{service.secondaryLabel}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us — 4-Pillar Trust Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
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
              desc: "Official warranty components, NVMe SSDs & transparent upfront estimates.",
            },
            {
              Icon: Clock,
              title: "Live Ticket Tracking",
              desc: "Real-time repair milestones from diagnosis to quality check.",
            },
            {
              Icon: Award,
              title: "AMC & Business Rentals",
              desc: "Dedicated office maintenance contracts, rentals & priority SLA support.",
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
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

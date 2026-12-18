"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Headphones,
  Zap,
  MonitorCheck,
  Clock,
  Wrench,
  Handshake,
  TrendingUp,
  Phone,
  Mail,
  Star,
  X,
} from "lucide-react";
import { AMC_PLANS, AMCPlan, COMPANY_INFO } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

export default function AMCPage() {
  const { showToast } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<AMCPlan | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [devicesCount, setDevicesCount] = useState("5");

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    showToast(
      `AMC inquiry sent for ${selectedPlan.name} (${devicesCount} systems)! (Preview Mode)`
    );
    setSelectedPlan(null);
    setCompanyName("");
    setPhone("");
  };

  return (
    <div className="bg-[#f4f7fc]">
      {/* Hero Banner */}
      <section className="hero-gradient border-b border-[#dde8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#d6e4fb] text-xs font-semibold text-[#1d3969]">
                <ShieldCheck className="w-4 h-4 text-[#0b63e5]" />
                <span>Keep Your Business Always Online</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-[#0f1e3a] leading-[1.12]">
                AMC &amp; Maintenance{" "}
                <span className="text-[#0b63e5] block">Plans</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#4b5e7c] leading-relaxed">
                Comprehensive Annual Maintenance Contracts for your computers, laptops and IT infrastructure.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                {["Preventive Care", "Quick Support", "Longer Lifespan"].map((pt) => (
                  <span key={pt} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0b63e5]" />
                    {pt}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#amc-plans"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-semibold shadow-md transition"
                >
                  <span>Choose Your Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-white bg-white">
                <img
                  src="/images/tech-desktop-repair.jpg"
                  alt="Technician performing preventive desktop maintenance"
                  className="w-full h-[250px] sm:h-[290px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="font-script text-2xl sm:text-3xl text-[#0b63e5] leading-tight -rotate-2 mb-3">
                Expert Support.
                <span className="block underline decoration-blue-400/70 underline-offset-4">
                  Zero Downtime.
                </span>
              </div>
              {[
                { Icon: Headphones, label: "Remote & Onsite Support" },
                { Icon: Zap, label: "Fast Response" },
                { Icon: ShieldCheck, label: "Affordable Plans" },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 bg-white/95 px-4 py-2.5 rounded-full border border-[#dce6f7] shadow-xs text-xs sm:text-sm font-bold text-[#15284b]"
                >
                  <Icon className="w-4 h-4 text-[#0b63e5] shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our AMC Plans */}
      <section id="amc-plans" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-center gap-4 mb-9">
          <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
            Our <span className="text-[#0b63e5]">AMC</span> Plans
          </h2>
          <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {AMC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-2xl p-6 flex flex-col relative transition ${
                plan.popular
                  ? "border-2 border-[#0b63e5] shadow-xl shadow-blue-500/10"
                  : "border border-[#dce6f7] card-shadow hover:border-[#0b63e5]"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-[#0b63e5] text-white text-xs font-bold shadow">
                  <Star className="w-3 h-3 fill-white" />
                  Most Popular
                </span>
              )}

              <div className="text-center pb-4 border-b border-[#eaf1fb]">
                <h3 className="text-xl font-extrabold text-[#0f1e3a]">{plan.name}</h3>
                <p className="text-xs text-[#4b5e7c] mt-1">{plan.subtitle}</p>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-extrabold text-[#0f1e3a]">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm font-semibold text-[#4b5e7c]">
                    / {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 py-5 flex-1 text-sm font-medium text-[#1d2d4a]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-2.5 rounded-full text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  plan.popular
                    ? "bg-[#0b63e5] hover:bg-[#094ec0] text-white shadow-md"
                    : "border border-[#0b63e5] text-[#0b63e5] hover:bg-[#eef4ff]"
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* 5-item Benefits Strip */}
        <div className="mt-8 bg-white rounded-2xl border border-[#dce6f7] p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 card-shadow">
          {[
            { Icon: MonitorCheck, title: "Proactive Monitoring", sub: "Prevent Issues Early" },
            { Icon: Clock, title: "Quick Response", sub: "Minimize Downtime" },
            { Icon: Wrench, title: "Expert Technicians", sub: "Skilled & Certified" },
            { Icon: Handshake, title: "Dedicated Support", sub: "Onsite & Remote" },
            { Icon: TrendingUp, title: "Better Productivity", sub: "Grow Your Business" },
          ].map(({ Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-bold text-[#0f1e3a]">{title}</div>
                <div className="text-[11px] text-[#4b5e7c]">{sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Need AMC Support CTA Strip */}
        <div className="mt-8 navy-gradient rounded-2xl px-6 py-5 sm:px-8 text-white flex flex-col lg:flex-row items-center justify-between gap-5 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Need AMC Support?</h3>
              <p className="text-xs sm:text-sm text-blue-100">
                Our team is always ready to help you.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-300" />
              {COMPANY_INFO.phone}
            </span>
            <span className="hidden sm:inline text-blue-400/40">|</span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-300" />
              {COMPANY_INFO.email}
            </span>
          </div>

          <button
            onClick={() => setSelectedPlan(AMC_PLANS[1])}
            className="px-6 py-2.5 rounded-full bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm transition cursor-pointer shrink-0"
          >
            Contact Us &rarr;
          </button>
        </div>
      </section>

      {/* Plan Inquiry Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#dce6f7] relative">
            <button
              onClick={() => setSelectedPlan(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-[#0f1e3a]">
              Request {selectedPlan.name}
            </h3>
            <p className="text-xs text-[#4b5e7c] mt-1">
              ₹{selectedPlan.price.toLocaleString("en-IN")} / {selectedPlan.period} &bull;{" "}
              {selectedPlan.subtitle}
            </p>
            <form onSubmit={handleRequestSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                  Your Name or Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Sri Murugan Enterprises"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 6380488373"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                  Number of Computers / Laptops
                </label>
                <input
                  type="number"
                  min={1}
                  value={devicesCount}
                  onChange={(e) => setDevicesCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold transition cursor-pointer"
              >
                Confirm Plan Request (Preview) &rarr;
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

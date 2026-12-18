"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Headphones,
  RefreshCw,
  Truck,
  Handshake,
  Building2,
  Phone,
  Mail,
  Star,
  X,
} from "lucide-react";
import { RENTAL_PLANS, RentalPlan, COMPANY_INFO } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

export default function RentalPage() {
  const { showToast } = useStore();
  const [selectedRental, setSelectedRental] = useState<RentalPlan | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [units, setUnits] = useState("2");
  const [months, setMonths] = useState("3 Months");

  const handleBookRental = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRental) return;
    showToast(
      `Rental request saved for ${units}x ${selectedRental.name} (${months})! (Preview)`
    );
    setSelectedRental(null);
    setCustomerName("");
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
                <span>Flexible Rental Solutions</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-[#0f1e3a] leading-[1.12]">
                Laptop &amp; Desktop{" "}
                <span className="text-[#0b63e5] block">Rental</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#4b5e7c] leading-relaxed">
                Power your business with flexible and affordable rental plans. Perfect for businesses, events and projects.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                {["Short & Long Term", "Business Ready", "Onsite Support"].map((pt) => (
                  <span key={pt} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0b63e5]" />
                    {pt}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#rental-plans"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-semibold shadow-md transition"
                >
                  <span>View Rental Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedRental(RENTAL_PLANS[1])}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#eef4ff] border border-[#c7daf8] text-[#0f1e3a] text-sm font-semibold transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#0b63e5]" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-white bg-white">
                <img
                  src="/images/hero-devices.jpg"
                  alt="Laptops and desktop setups ready for rent"
                  className="w-full h-[250px] sm:h-[290px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <div className="font-script text-2xl sm:text-3xl text-[#0b63e5] leading-tight -rotate-3">
                Rent Today.
                <span className="block underline decoration-blue-400/70 underline-offset-4">
                  Work Better.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Rental Plans */}
      <section id="rental-plans" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-center gap-4 mb-9">
          <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
            Our <span className="text-[#0b63e5]">Rental</span> Plans
          </h2>
          <span className="hidden sm:block h-px w-24 bg-[#c9d9f3]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {RENTAL_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-2xl p-5 flex flex-col relative transition ${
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

              <h3 className="text-lg font-extrabold text-[#0f1e3a] text-center mb-4">
                {plan.name}
              </h3>

              <div className="flex items-center gap-3 pb-4 border-b border-[#eaf1fb]">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-24 h-20 object-contain rounded-lg bg-white shrink-0"
                />
                <div>
                  <div className="text-xs font-semibold text-[#4b5e7c]">
                    {plan.deviceType}
                  </div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-extrabold text-[#0f1e3a]">
                      ₹{plan.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs font-semibold text-[#4b5e7c]">
                      / {plan.period}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 py-4 flex-1 text-xs sm:text-sm font-medium text-[#1d2d4a]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedRental(plan)}
                className={`w-full py-2.5 rounded-full text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  plan.popular
                    ? "bg-[#0b63e5] hover:bg-[#094ec0] text-white shadow-md"
                    : "border border-[#0b63e5] text-[#0b63e5] hover:bg-[#eef4ff]"
                }`}
              >
                <span>Rent Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* 5-item Strip */}
        <div className="mt-8 bg-white rounded-2xl border border-[#dce6f7] p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 card-shadow">
          {[
            { Icon: ShieldCheck, title: "No Large Investment", sub: "Pay Monthly" },
            { Icon: Headphones, title: "Technical Support", sub: "Included" },
            { Icon: RefreshCw, title: "Upgrade Anytime", sub: "Scale as You Grow" },
            { Icon: Truck, title: "Quick Delivery", sub: "Fast Doorstep Dispatch" },
            { Icon: Handshake, title: "Trusted by", sub: "Businesses" },
          ].map(({ Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-bold text-[#0f1e3a]">{title}</div>
                <div className="text-[11px] text-[#4b5e7c]">{sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 navy-gradient rounded-2xl px-6 py-5 sm:px-8 text-white flex flex-col lg:flex-row items-center justify-between gap-5 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Need a Rental for Your Business?</h3>
              <p className="text-xs sm:text-sm text-blue-100">
                Get the best rental plan tailored to your needs.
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
            onClick={() => setSelectedRental(RENTAL_PLANS[1])}
            className="px-6 py-2.5 rounded-full bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm transition cursor-pointer shrink-0"
          >
            Book Now &rarr;
          </button>
        </div>
      </section>

      {/* Rental Booking Modal */}
      {selectedRental && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#dce6f7] relative">
            <button
              onClick={() => setSelectedRental(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-[#0f1e3a]">
              Book {selectedRental.name}
            </h3>
            <p className="text-xs text-[#4b5e7c] mt-1">
              ₹{selectedRental.price.toLocaleString("en-IN")} / {selectedRental.period}
            </p>
            <form onSubmit={handleBookRental} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                  Name / Organization *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name or company"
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                    Units Needed
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={units}
                    onChange={(e) => setUnits(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1d2d4a] mb-1">
                    Duration
                  </label>
                  <select
                    value={months}
                    onChange={(e) => setMonths(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#d6e2f5] text-sm bg-white outline-none focus:border-[#0b63e5]"
                  >
                    <option>1 Month</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>12 Months</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold transition cursor-pointer"
              >
                Submit Rental Request (Preview) &rarr;
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

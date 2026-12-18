"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck2, Truck, Wrench, ShieldCheck, ArrowRight } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "Book Your Service",
    desc: "Share your laptop or desktop issue online or call +91 6380488373 for instant scheduling.",
    Icon: CalendarCheck2,
  },
  {
    step: "STEP 02",
    title: "Doorstep Visit or Pickup",
    desc: "Same-day technician arrival (30–40 mins ETA where available) or convenient local & courier pickup.",
    Icon: Truck,
  },
  {
    step: "STEP 03",
    title: "Diagnosis & OEM Repair",
    desc: "Upfront transparent pricing with zero hidden charges using OEM high-quality replacement parts.",
    Icon: Wrench,
  },
  {
    step: "STEP 04",
    title: "Testing & Warranty Cover",
    desc: "Thorough quality verification with data privacy assurance plus parts & service warranty coverage.",
    Icon: ShieldCheck,
  },
];

/** Clean 4-step service workflow shown above the Shop row on the home page. */
export default function HowItWorksSection() {
  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a] uppercase tracking-tight">
            How It Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Simple 4-step process from service request to warranty-backed completion
          </p>
        </div>
        <Link
          href="/book-doorstep"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0b63e5] hover:underline uppercase tracking-wide whitespace-nowrap"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {WORKFLOW_STEPS.map(({ step, title, desc, Icon }) => (
          <div
            key={step}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#0b63e5] hover:shadow-sm transition flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="inline-block px-2.5 py-0.5 rounded bg-slate-100 text-[#0b63e5] text-[10px] font-bold uppercase tracking-wider">
                {step}
              </span>
              <div className="w-9 h-9 rounded-lg bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
                <Icon className="w-4.5 h-4.5" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#0f1e3a] mb-1">{title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

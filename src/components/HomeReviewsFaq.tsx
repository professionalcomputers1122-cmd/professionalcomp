"use client";

import React, { useState } from "react";
import { ChevronDown, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";

const PROFILE_FEEDBACK_HIGHLIGHTS = [
  {
    id: "rev-1",
    topic: "Prompt Troubleshooting & Service",
    category: "Google Profile Highlight",
    summary:
      "Praised by local customers for fast response times, clear diagnostics, and reliable laptop and desktop repair solutions.",
  },
  {
    id: "rev-2",
    topic: "Hardware, Upgrades & Data Recovery",
    category: "Google Profile Highlight",
    summary:
      "Trusted for SSD/RAM upgrades, motherboard troubleshooting, OEM replacement parts, and confidential HDD/SSD data recovery.",
  },
  {
    id: "rev-3",
    topic: "Friendly Support & Business AMC",
    category: "Google Profile Highlight",
    summary:
      "Recognized across Jaya Nagar, Tiruvallur for friendly customer care, upfront pricing, and dependable office AMC & rental support.",
  },
];

const HOME_FAQS = [
  {
    q: "Do you provide same-day service and courier or local pickups?",
    a: "Yes. We offer same-day service and component replacement (with 30–40 mins ETA doorstep arrival in serviceable pincodes), along with flexible local and courier pickup options.",
  },
  {
    q: "Is pricing transparent and does warranty cover services as well?",
    a: "Yes. We provide a clear upfront quote with zero hidden charges before starting work, and warranty coverage applies to both service workmanship and OEM replacement parts.",
  },
  {
    q: "How do you protect my data privacy during repairs or upgrades?",
    a: "All laptops, desktops, and storage drives are handled by certified technicians under strict data security and confidentiality protocols, so your files remain safe and untouched.",
  },
];

export function GoogleProfileReviewsSection() {
  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-12">
      <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 sm:p-8 card-shadow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-[11px] font-bold uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Jaya Nagar, Tiruvallur • Google Profile</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a]">
              Customer Reviews &amp; Ratings
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5e7c] mt-1">
              Professional Computers — Jaya Nagar, Tiruvallur
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-xs font-bold text-[#0f1e3a]">
              <GoogleLogo className="w-4 h-4 shrink-0" />
              <span>5/5</span>
              <GoogleStars count={5} />
              <span className="text-[#4b5e7c] font-semibold">Google Reviews</span>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Professional+Computers+Jaya+Nagar+Tiruvallur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#09152b] hover:bg-[#0b63e5] text-white text-xs font-bold transition whitespace-nowrap"
            >
              <span>View on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROFILE_FEEDBACK_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <GoogleStars count={5} />
                <GoogleLogo className="w-4 h-4 shrink-0" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-[#0f1e3a] mb-1">
                  {item.topic}
                </h3>
                <p className="text-xs text-[#4b5e7c] leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>{item.category}</span>
                <span>Jaya Nagar, Tiruvallur</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-[11px] font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Quick Answers</span>
          </span>
          <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
            Frequently Asked <span className="text-[#0b63e5]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-xl border border-[#dce6f7] overflow-hidden card-shadow"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition"
                >
                  <span className="font-bold text-sm sm:text-base text-[#0f1e3a]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0b63e5] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-[#4b5e7c] leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

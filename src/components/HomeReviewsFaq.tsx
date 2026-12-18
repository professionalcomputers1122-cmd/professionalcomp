"use client";

import React, { useState } from "react";
import { ChevronDown, ExternalLink, MapPin, ShieldCheck, Quote } from "lucide-react";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";

const GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/place/Professional+Computers/@13.14412,79.8945071,17z/data=!4m8!3m7!1s0x3a52912b37070f8d:0x2e9b2df7e95ce6f!8m2!3d13.14412!4d79.8945071!9m1!1b1!16s%2Fg%2F11wjpzl7b2";

const GOOGLE_BUSINESS_REVIEWS = [
  {
    id: "balasubramani-v",
    author: "BALASUBRAMANI V",
    initials: "BV",
    meta: "2 reviews • 1 photo",
    date: "a month ago",
    stars: 5,
    quote:
      "I had a hard drive failure issue with my laptop and contacted Professional Computers for support. The owner, Mr. Ebenezer, was very friendly, professional, and customer-focused. He personally understood my concern, and the team quickly diagnosed the issue and replaced the hard drive on the same day. The best part was that my laptop was ready to use on the very same day!",
  },
  {
    id: "hasini-sharmila",
    author: "Hasini Sharmila",
    initials: "HS",
    meta: "Local Guide • 28 reviews • 2 photos",
    date: "3 weeks ago",
    stars: 5,
    quote:
      "I am very satisfied with the service. They listened calmly, waited patiently to understand everything, and fixed my issue completely—all at a fair and reasonable price. Thank you!",
  },
  {
    id: "keshav",
    author: "Keshav",
    initials: "KE",
    meta: "1 review",
    date: "3 months ago",
    stars: 5,
    quote:
      "Excellent service! I purchased my complete PC set over a call without visiting the shop, and they fulfilled all my work requirements perfectly. They themselves came and installed it at my site properly. Very professional, trustworthy and hassle-free service. Highly recommended!",
  },
  {
    id: "ajay-prasad",
    author: "AJAY PRASAD K J",
    initials: "AP",
    meta: "7 reviews",
    date: "2 months ago",
    stars: 5,
    quote:
      "They provided on-site service for one of our office system which was having problem, they helped to resolve it by providing required hardware support, os installation, driver installation and softwares installation as promised.",
  },
  {
    id: "masappan-murugan",
    author: "Masappan Murugan",
    initials: "MM",
    meta: "6 reviews • 3 photos",
    date: "a month ago",
    stars: 5,
    quote:
      "Good service and excellent assistance for system and laptop services. Quick response and professional support. Highly satisfied.",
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
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll
    ? GOOGLE_BUSINESS_REVIEWS
    : GOOGLE_BUSINESS_REVIEWS.slice(0, 3);

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-12">
      <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 sm:p-8 card-shadow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-[11px] font-bold uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Jaya Nagar, Tiruvallur • Google Business Profile</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a]">
              Customer Reviews from Google
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5e7c] mt-1">
              Original verified feedback for Professional Computers, Jaya Nagar, Tiruvallur
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-xs font-bold text-[#0f1e3a]">
              <GoogleLogo className="w-4 h-4 shrink-0" />
              <span>5.0</span>
              <GoogleStars count={5} />
              <span className="text-[#4b5e7c] font-semibold">38 Google Reviews</span>
            </div>
            <a
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#09152b] hover:bg-[#0b63e5] text-white text-xs font-bold transition whitespace-nowrap"
            >
              <span>Read All 38 on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#09152b] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-xs sm:text-sm text-[#0f1e3a] truncate">
                        {review.author}
                      </h3>
                      <p className="text-[11px] text-slate-500 truncate">
                        {review.meta}
                      </p>
                    </div>
                  </div>
                  <GoogleLogo className="w-4 h-4 shrink-0 mt-0.5" />
                </div>

                <div className="flex items-center gap-2 mb-2.5">
                  <GoogleStars count={review.stars} />
                  <span className="text-[11px] font-medium text-slate-500">
                    {review.date}
                  </span>
                </div>

                <div className="relative">
                  <Quote className="w-3.5 h-3.5 text-[#0b63e5]/35 mb-1" />
                  <p className="text-xs text-[#334155] leading-relaxed">
                    {review.quote}
                  </p>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Google Review</span>
                <span>Jaya Nagar, Tiruvallur</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-4 py-2 rounded-lg border border-slate-200 bg-[#f8fafc] hover:border-[#0b63e5] hover:text-[#0b63e5] text-xs font-bold text-[#0f1e3a] transition cursor-pointer"
          >
            {showAll
              ? "Show Fewer Reviews"
              : `Show More Google Reviews (${GOOGLE_BUSINESS_REVIEWS.length})`}
          </button>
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

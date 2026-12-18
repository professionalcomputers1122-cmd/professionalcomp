"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { COMPANY_INFO } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

const SOCIAL_LINKS = [
  {
    label: "YouTube",
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    label: "X",
    svg: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast(`Subscribed ${email} to tech updates (Frontend Preview)`);
    setEmail("");
  };

  return (
    <footer className="bg-[#06204b] text-white mt-auto border-t border-blue-900/50">
      {/* Newsletter & Support Top Strip */}
      <div className="border-b border-blue-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <h3 className="font-bold text-base">Subscribe to Our Newsletter</h3>
              <p className="text-xs sm:text-sm text-blue-200">
                Get the latest offers, tech updates, and IT security tips!
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md bg-white rounded-xl overflow-hidden p-1 shadow-md"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-3.5 py-2 text-sm text-[#0f1e3a] outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-semibold transition cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </form>

          <div className="flex items-center gap-3">
            <span className="text-sm text-blue-200 font-medium">Follow Us</span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ svg, label }) => (
                <a
                  key={label}
                  href="#social"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`${label} link clicked (connect social URL before launch)`);
                  }}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white text-[#072452] hover:bg-blue-400 hover:text-white flex items-center justify-center transition"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns & Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-blue-800/60">
          <div className="space-y-3">
            <BrandLogo inverted />
            <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
              Your complete IT solutions partner for genuine computers, doorstep repairs, annual maintenance contracts, and business rentals.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-blue-200 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition">IT Services</Link></li>
              <li><Link href="/shop" className="hover:text-white transition">Shop Computers</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-blue-200 mb-3">
              Support & Plans
            </h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link href="/amc" className="hover:text-white transition">AMC & Maintenance</Link></li>
              <li><Link href="/rental" className="hover:text-white transition">Laptop & Desktop Rental</Link></li>
              <li><Link href="/book-doorstep" className="hover:text-white transition">Book Door Step Service</Link></li>
              <li><Link href="/track-service" className="hover:text-white transition">Track Your Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-blue-200 mb-3">
              Contact Info
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                <span className="break-all text-xs sm:text-[13px]">{COMPANY_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{COMPANY_INFO.area}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>|</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>|</span>
            <Link href="/shop" className="hover:text-white">Shop</Link>
            <span>|</span>
            <Link href="/amc" className="hover:text-white">AMC & Rental</Link>
            <span>|</span>
            <Link href="/book-doorstep" className="hover:text-white">Book Door Step</Link>
            <span>|</span>
            <Link href="/track-service" className="hover:text-white">Track Your Service</Link>
            <span>|</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span>|</span>
            <Link href="/about" className="hover:text-white">About</Link>
          </div>
          <p>© 2026 Professional Computers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

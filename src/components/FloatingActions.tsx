"use client";

import React from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";

export default function FloatingActions() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <a
        href={`https://wa.me/91${COMPANY_INFO.whatsapp}?text=Hello%20Professional%20Computers%2C%20I%20would%20like%20assistance.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-16 left-5 z-30 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <button
        onClick={scrollToTop}
        aria-label="Back to Top"
        className="fixed bottom-5 right-5 z-30 px-4 py-2.5 rounded-full bg-[#072452] hover:bg-[#0b63e5] text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 transition cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5" />
        <span>Back to Top</span>
      </button>
    </>
  );
}

"use client";

import React from "react";

interface BrandItem {
  id: string;
  name: string;
  category: string;
  renderMark: () => React.ReactNode;
}

const SERVICE_BRANDS: BrandItem[] = [
  {
    id: "dell",
    name: "Dell",
    category: "Laptops & Spares",
    renderMark: () => (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="16.5" fill="none" stroke="#007DB8" strokeWidth="2.4" />
        <text
          x="18"
          y="21.5"
          textAnchor="middle"
          fill="#007DB8"
          fontSize="10.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          DELL
        </text>
      </svg>
    ),
  },
  {
    id: "microsoft",
    name: "Microsoft",
    category: "365 & Windows",
    renderMark: () => (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="11" height="11" fill="#F25022" />
        <rect x="15" y="2" width="11" height="11" fill="#7FBA00" />
        <rect x="2" y="15" width="11" height="11" fill="#00A4EF" />
        <rect x="15" y="15" width="11" height="11" fill="#FFB900" />
      </svg>
    ),
  },
  {
    id: "hp",
    name: "HP",
    category: "Business Systems",
    renderMark: () => (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="16.5" fill="#0096D6" />
        <text
          x="18"
          y="22.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="system-ui, sans-serif"
        >
          hp
        </text>
      </svg>
    ),
  },
  {
    id: "lenovo",
    name: "Lenovo",
    category: "ThinkPad & IdeaPad",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="5" width="28" height="22" rx="4" fill="#E2231A" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          L
        </text>
      </svg>
    ),
  },
  {
    id: "asus",
    name: "ASUS",
    category: "Laptops & Boards",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="6" width="28" height="20" rx="4" fill="#00539B" />
        <path
          d="M8 21L13.5 11H16.5L22 21H19L15 13.5L11 21H8Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "bitdefender",
    name: "Bitdefender",
    category: "Endpoint Security",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M16 3L27 7.5V15.5C27 22.3 22.2 27.6 16 29.5C9.8 27.6 5 22.3 5 15.5V7.5L16 3Z"
          fill="#ED1C24"
        />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          B
        </text>
      </svg>
    ),
  },
  {
    id: "intel",
    name: "Intel",
    category: "Processors & NUC",
    renderMark: () => (
      <svg viewBox="0 0 36 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="6" width="32" height="20" rx="10" fill="none" stroke="#0068B5" strokeWidth="2.4" />
        <circle cx="27.5" cy="11.5" r="2" fill="#00C7FD" />
        <text
          x="15.5"
          y="20"
          textAnchor="middle"
          fill="#0068B5"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          i
        </text>
      </svg>
    ),
  },
  {
    id: "acer",
    name: "Acer",
    category: "Laptops & Displays",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="5" width="28" height="22" rx="5" fill="#83B81A" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          a
        </text>
      </svg>
    ),
  },
  {
    id: "crucial",
    name: "Crucial",
    category: "NVMe SSD & RAM",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="3" fill="#0F1E3A" />
        <rect x="8" y="10" width="5" height="12" rx="1" fill="#0B63E5" />
        <rect x="15" y="10" width="9" height="5" rx="1" fill="#38BDF8" />
        <rect x="15" y="17" width="9" height="5" rx="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "tplink",
    name: "TP-Link",
    category: "Wi-Fi & Networking",
    renderMark: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="13.5" fill="#4ACBD6" />
        <path
          d="M11 16C11 13.2 13.2 11 16 11H21V15H16C15.4 15 15 15.4 15 16V21H11V16Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
];

/** Continuous infinite horizontal logo slider of IT brands serviced & supplied. */
export default function BrandLogoMarquee() {
  return (
    <section
      aria-label="Brands we service and supply"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-8"
    >
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs py-4 px-4 sm:px-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            Authorized Service, Upgrades &amp; Genuine Spares For Leading IT Brands
          </p>
          <span className="text-[11px] font-semibold text-[#0b63e5]">
            100% Genuine OEM Components &amp; Licenses
          </span>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="animate-brand-marquee gap-4 py-1">
            {[...SERVICE_BRANDS, ...SERVICE_BRANDS].map((brand, index) => (
              <div
                key={`${brand.id}-${index}`}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 bg-[#f8fafc] hover:bg-white hover:border-[#0b63e5] hover:shadow-xs transition shrink-0 min-w-[178px]"
              >
                {brand.renderMark()}
                <div className="leading-tight">
                  <div className="text-sm font-extrabold text-[#0f1e3a] tracking-tight">
                    {brand.name}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">
                    {brand.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

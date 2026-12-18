"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingCart, Star, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

const HOME_SHOP_TABS = [
  { id: "featured", label: "All Featured" },
  { id: "spares", label: "Genuine Spares" },
  { id: "software", label: "Antivirus & OS" },
  { id: "systems", label: "Laptops & Systems" },
] as const;

type ShopTabId = (typeof HOME_SHOP_TABS)[number]["id"];

const TAB_PRODUCT_IDS: Record<ShopTabId, string[]> = {
  featured: [
    "oem-laptop-battery-pack",
    "oem-usbc-power-adapter",
    "oem-fhd-laptop-display",
    "crucial-p3-1tb-nvme",
    "gaming-system-upgrade-kit",
    "bitdefender-total-security",
    "ms-office-home-business",
    "windows-10-pro-license",
  ],
  spares: [
    "oem-laptop-battery-pack",
    "oem-fhd-laptop-display",
    "oem-usbc-power-adapter",
    "crucial-p3-1tb-nvme",
  ],
  software: [
    "bitdefender-total-security",
    "ms-office-home-business",
    "windows-10-pro-license",
    "gaming-system-upgrade-kit",
  ],
  systems: [
    "lenovo-ideapad-slim-3",
    "hp-victus-gaming-15",
    "dell-optiplex-bundle",
    "lg-24-ips-monitor",
  ],
};

/** Interactive Shop & Genuine Spares showcase rendered on the home page. */
export default function HomeShopSection() {
  const [activeTab, setActiveTab] = useState<ShopTabId>("featured");
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const visibleProducts = useMemo(() => {
    const ids = TAB_PRODUCT_IDS[activeTab];
    const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
    return ids.map((id) => byId.get(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [activeTab]);

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#eef4ff] text-[#0b63e5] text-[11px] font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Genuine Products &amp; OEM Spares
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a] uppercase tracking-tight">
            Shop Spares, Upgrades &amp; IT Products
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
            Original laptop batteries, FHD screens, NVMe SSDs, Bitdefender, MS Office &amp; workstations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {HOME_SHOP_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#09152b] text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#0b63e5] hover:text-[#0b63e5]"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold text-[#0b63e5] hover:underline whitespace-nowrap"
          >
            <span>View Full Shop</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleProducts.map((product) => {
          const isWished = wishlist.includes(product.id);
          return (
            <div
              key={product.id}
              className="group bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md hover:border-[#0b63e5] transition flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[#0b63e5] text-[10px] font-bold uppercase tracking-wider truncate">
                  {product.badge || product.category}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={`Wishlist ${product.name}`}
                  className={`p-1.5 rounded-lg border transition cursor-pointer ${
                    isWished
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isWished ? "fill-rose-500" : ""}`} />
                </button>
              </div>

              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-50 mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="font-bold text-sm text-[#0f1e3a] leading-snug line-clamp-2 min-h-[2.5rem] mb-1">
                {product.name}
              </h3>
              <p className="text-[11px] text-slate-600 leading-snug line-clamp-2 mb-3 flex-1">
                {product.specs}
              </p>

              <div className="flex items-center gap-1.5 text-xs mb-3">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[11px]">
                  <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[11px] text-slate-500">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-baseline justify-between gap-2 pt-2.5 border-t border-slate-100 mb-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-extrabold text-[#0f1e3a]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {product.discountPercent}% OFF
                </span>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product)}
                className="w-full py-2.5 rounded-lg bg-[#09152b] hover:bg-[#0b63e5] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

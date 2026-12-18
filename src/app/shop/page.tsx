"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Menu,
  ChevronRight,
  Laptop,
  Monitor,
  Cpu,
  HardDrive,
  Mouse,
  Wifi,
  Printer,
  Disc,
  Package,
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  CreditCard,
  Search,
  LayoutGrid,
  List,
  Star,
  ShoppingCart,
  Heart,
  Plus,
  Minus,
  Trash2,
  Award,
  ArrowRight,
  PlayCircle,
  Cpu as CpuIcon,
  Lock,
} from "lucide-react";
import { Product, PRODUCTS, SHOP_CATEGORIES } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";
import ProductMediaModal from "@/components/ProductMediaModal";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "All Products": LayoutGrid,
  "Laptops & Notebooks": Laptop,
  "Desktops & All-in-Ones": Monitor,
  Components: Cpu,
  "Storage Devices": HardDrive,
  "Monitors & Displays": Monitor,
  Accessories: Mouse,
  Networking: Wifi,
  "Printers & Scanners": Printer,
  Software: Disc,
  Others: Package,
};

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "All Products";
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"popularity" | "price-asc" | "price-desc">("popularity");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);

  const {
    cart,
    cartSubtotal,
    addToCart,
    updateQty,
    removeFromCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat) setSelectedCategory(paramCat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCategory !== "All Products") {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.specs.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-[#f4f7fc] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar: Shop Categories + Deal Promo */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-2xl border border-[#dce6f7] card-shadow overflow-hidden">
              <div className="bg-[#072452] text-white px-4 py-3.5 flex items-center gap-2.5 font-bold text-sm">
                <Menu className="w-4 h-4 text-blue-300" />
                <span>Shop Categories</span>
              </div>
              <ul className="divide-y divide-[#eef3fb]">
                {SHOP_CATEGORIES.map((category) => {
                  const Icon = CATEGORY_ICONS[category] || Package;
                  const active = selectedCategory === category;
                  return (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full px-4 py-2.5 flex items-center justify-between text-left text-[13px] font-semibold transition cursor-pointer ${
                          active
                            ? "bg-[#eef4ff] text-[#0b63e5]"
                            : "text-[#1d2d4a] hover:bg-[#f8fbff]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-[#0b63e5]" />
                          <span>{category}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Promo Banner */}
            <div className="navy-gradient rounded-2xl p-5 text-white card-shadow overflow-hidden relative">
              <div className="space-y-2 relative z-10">
                <h3 className="text-xl font-extrabold leading-snug">
                  Get the Best{" "}
                  <span className="text-amber-300">Deals Today!</span>
                </h3>
                <p className="text-xs text-blue-100">
                  Save More on Top Brands
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("All Products");
                    setSortBy("price-asc");
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#072452] text-xs font-extrabold transition cursor-pointer"
                >
                  <span>Shop Deals</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="mt-4 rounded-xl overflow-hidden bg-white/10 p-2">
                <img
                  src="/images/product-laptop-silver.jpg"
                  alt="Featured laptop deal"
                  className="w-full h-28 object-contain rounded-lg bg-white"
                />
              </div>
            </div>
          </aside>

          {/* Main Shop Column */}
          <div className="lg:col-span-9 space-y-6">
            {/* Corporate Laptop & Desktop Upgrades & Software Hero Banner (Neutral Charcoal + Seamless Full-Bleed Image) */}
            <div className="rounded-2xl border border-neutral-800 bg-[#111215] shadow-xl relative overflow-hidden text-white min-h-[280px] sm:min-h-[300px] flex items-center">
              {/* Full-Bleed Right-Side Background Image (Zero Box Border) */}
              <div className="hidden md:block absolute inset-y-0 right-0 w-[58%] pointer-events-none">
                <img
                  src="/images/banner-custom-pc.jpg"
                  alt="Laptop & Desktop Upgrades and Software Shop"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, #111215 0%, rgba(17,18,21,0.92) 25%, rgba(17,18,21,0.4) 60%, rgba(17,18,21,0.08) 100%)",
                  }}
                />
              </div>

              {/* Mobile Subtle Background */}
              <div className="md:hidden absolute inset-0 pointer-events-none">
                <img
                  src="/images/banner-custom-pc.jpg"
                  alt="Laptop & Desktop Upgrades and Software Shop"
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#111215] via-[#111215]/85 to-[#111215]/50" />
              </div>

              <div className="relative z-10 w-full p-6 sm:p-8">
                <div className="max-w-lg space-y-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white text-[#111215] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                    <CpuIcon className="w-3.5 h-3.5" />
                    <span>Laptop &amp; Desktop Upgrades &bull; Security Software</span>
                  </span>
                  <h1 className="text-2xl sm:text-3xl xl:text-[34px] font-extrabold leading-[1.12] tracking-tight">
                    Laptop &amp; Desktop Upgrades{" "}
                    <span className="text-neutral-300 block">
                      &amp; Security Software.
                    </span>
                  </h1>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    Upgrade speed with NVMe SSDs, DDR5 RAM &amp; GPUs — plus{" "}
                    <strong className="text-white">Bitdefender Antivirus</strong>,{" "}
                    <strong className="text-white">MS Office</strong> &amp;{" "}
                    <strong className="text-white">Windows 10</strong> licenses.
                  </p>

                  {/* Interactive Quick Filter Badges */}
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {[
                      { label: "Laptop & Desktop Upgrades", cat: "Components" },
                      { label: "Bitdefender Antivirus", cat: "Software" },
                      { label: "MS Office", cat: "Software" },
                      { label: "Windows 10 Pro", cat: "Software" },
                    ].map((pill) => (
                      <button
                        key={pill.label}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(pill.cat);
                          document
                            .getElementById("products-catalog")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white hover:text-[#111215] border border-white/15 text-[11px] font-semibold text-neutral-100 transition cursor-pointer"
                      >
                        <Lock className="w-3 h-3 opacity-80" />
                        <span>{pill.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("Software");
                        document
                          .getElementById("products-catalog")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-neutral-200 text-[#111215] text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer"
                    >
                      <span>Shop Software &amp; Antivirus</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("Components");
                        document
                          .getElementById("products-catalog")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                    >
                      <span>Laptop &amp; Desktop Upgrades</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute bottom-4 right-4 z-10 bg-black/70 backdrop-blur-xs text-white px-3.5 py-1.5 rounded-lg border border-white/15 items-center gap-2 text-xs font-bold">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Genuine Licenses</span>
              </div>
            </div>

            {/* 5-Item Benefit Strip */}
            <div className="bg-white rounded-2xl border border-[#dce6f7] p-4 grid grid-cols-2 sm:grid-cols-5 gap-3 card-shadow">
              {[
                { Icon: Truck, title: "Fast Delivery", sub: "Across India" },
                { Icon: ShieldCheck, title: "Genuine Products", sub: "Trusted Brands" },
                { Icon: Headphones, title: "Expert Support", sub: "Always Here" },
                { Icon: RotateCcw, title: "Easy Returns", sub: "Hassle Free" },
                { Icon: CreditCard, title: "Secure Payments", sub: "Multiple Options" },
              ].map(({ Icon, title, sub }) => (
                <div key={title} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-bold text-[#0f1e3a]">{title}</div>
                    <div className="text-[10px] text-[#4b5e7c]">{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Products + Sticky Cart Grid */}
            <div id="products-catalog" className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Products Grid Section */}
              <div className="xl:col-span-9 space-y-4">
                <div className="bg-white rounded-2xl border border-[#dce6f7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 card-shadow">
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-[#0b63e5]" />
                    <h2 className="text-lg font-extrabold text-[#0f1e3a]">
                      {selectedCategory === "All Products" ? "Our Products" : selectedCategory}
                    </h2>
                    <span className="text-xs font-semibold text-[#4b5e7c]">
                      ({filteredProducts.length})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-[#d6e2f5] text-xs outline-none focus:border-[#0b63e5] w-44"
                      />
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(e.target.value as "popularity" | "price-asc" | "price-desc")
                      }
                      aria-label="Sort products"
                      className="px-2.5 py-1.5 rounded-lg border border-[#d6e2f5] text-xs font-semibold text-[#1d2d4a] bg-white outline-none"
                    >
                      <option value="popularity">Sort by: Popularity</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                    <div className="flex rounded-lg border border-[#d6e2f5] overflow-hidden">
                      <button
                        onClick={() => setViewMode("grid")}
                        aria-label="Grid view"
                        className={`p-1.5 cursor-pointer ${
                          viewMode === "grid"
                            ? "bg-[#072452] text-white"
                            : "bg-white text-slate-500"
                        }`}
                      >
                        <LayoutGrid className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setViewMode("list")}
                        aria-label="List view"
                        className={`p-1.5 cursor-pointer ${
                          viewMode === "list"
                            ? "bg-[#072452] text-white"
                            : "bg-white text-slate-500"
                        }`}
                      >
                        <List className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#dce6f7] p-10 text-center space-y-3">
                    <p className="font-bold text-[#0f1e3a]">
                      No products matched this category or search.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory("All Products");
                        setSearchQuery("");
                      }}
                      className="px-5 py-2 rounded-full bg-[#0b63e5] text-white text-xs font-bold cursor-pointer"
                    >
                      Show All Products
                    </button>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                        : "space-y-4"
                    }
                  >
                    {filteredProducts.map((product) => {
                      const isWishlisted = wishlist.includes(product.id);
                      return (
                        <div
                          key={product.id}
                          className={`bg-white rounded-2xl border border-[#dce6f7] p-4 card-shadow hover:border-[#0b63e5] transition flex ${
                            viewMode === "list" ? "flex-col sm:flex-row gap-4 items-center" : "flex-col"
                          }`}
                        >
                          <div className={viewMode === "list" ? "w-44 shrink-0" : "w-full"}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                                In Stock
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPreviewProduct(product)}
                              className="h-36 w-full flex items-center justify-center bg-white rounded-xl overflow-hidden relative cursor-pointer"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-32 w-auto object-contain"
                              />
                              {product.video && (
                                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold">
                                  <PlayCircle className="w-3 h-3 text-emerald-400" />
                                  <span>Video &amp; Photos</span>
                                </span>
                              )}
                            </button>
                          </div>

                          <div className="flex-1 flex flex-col w-full">
                            <h3 className="font-bold text-sm text-[#0f1e3a] line-clamp-2 mt-2">
                              {product.name}
                            </h3>
                            <p className="text-[11px] text-[#4b5e7c] mt-1 line-clamp-1">
                              {product.specs}
                            </p>
                            <div className="flex items-center gap-1 text-xs mt-1.5 mb-2">
                              <div className="flex text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.round(product.rating)
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-slate-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="font-bold text-[#0f1e3a] text-[11px]">
                                {product.rating}
                              </span>
                              <span className="text-[11px] text-[#4b5e7c]">
                                ({product.reviews} reviews)
                              </span>
                            </div>

                            <div className="flex items-center flex-wrap gap-2 mb-3 mt-auto">
                              <span className="text-base font-extrabold text-[#0f1e3a]">
                                ₹{product.price.toLocaleString("en-IN")}
                              </span>
                              <span className="text-xs text-slate-400 line-through">
                                ₹{product.originalPrice.toLocaleString("en-IN")}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500 text-white">
                                {product.discountPercent}% OFF
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => addToCart(product)}
                                className="flex-1 py-2 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                              >
                                <ShoppingCart className="w-3.5 h-3.5" />
                                <span>Add to Cart</span>
                              </button>
                              <button
                                onClick={() => toggleWishlist(product.id)}
                                aria-label="Toggle wishlist"
                                className={`p-2 rounded-xl border transition cursor-pointer ${
                                  isWishlisted
                                    ? "bg-red-50 border-red-200 text-red-500"
                                    : "border-[#d6e2f5] text-[#0b63e5] hover:bg-[#eef4ff]"
                                }`}
                              >
                                <Heart
                                  className={`w-4 h-4 ${isWishlisted ? "fill-red-500" : ""}`}
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Sticky Your Cart Sidebar */}
              <aside className="xl:col-span-3 bg-white rounded-2xl border border-[#dce6f7] p-4 card-shadow sticky top-28">
                <h2 className="text-base font-extrabold text-[#0f1e3a] pb-3 border-b border-[#e5edf9]">
                  Your Cart
                </h2>

                {cart.length === 0 ? (
                  <p className="text-xs text-[#4b5e7c] py-6 text-center">
                    No items in cart yet.
                  </p>
                ) : (
                  <div className="divide-y divide-[#eef3fb] max-h-80 overflow-y-auto">
                    {cart.map(({ product, quantity }) => (
                      <div key={product.id} className="py-3 flex gap-2.5 items-start">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-11 h-11 object-contain rounded-lg border border-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-[#0f1e3a] line-clamp-2">
                            {product.name}
                          </div>
                          <div className="text-xs font-extrabold text-[#0b63e5] mt-0.5">
                            ₹{product.price.toLocaleString("en-IN")}
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="inline-flex items-center border border-[#d6e2f5] rounded-lg">
                              <button
                                onClick={() => updateQty(product.id, -1)}
                                className="px-1.5 py-0.5 text-slate-600 hover:text-[#0b63e5] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold">{quantity}</span>
                              <button
                                onClick={() => updateQty(product.id, 1)}
                                className="px-1.5 py-0.5 text-slate-600 hover:text-[#0b63e5] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(product.id)}
                              className="text-slate-400 hover:text-red-500 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[#e5edf9] space-y-2.5 mt-2">
                  <div className="flex items-center justify-between text-sm font-extrabold text-[#0f1e3a]">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <Link
                    href="/cart"
                    className="w-full py-2.5 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold flex items-center justify-center gap-1 transition"
                  >
                    <span>View Cart</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/cart"
                    className="w-full py-2.5 rounded-xl border border-[#c7daf8] hover:bg-[#eef4ff] text-[#0f1e3a] text-xs font-bold flex items-center justify-center gap-1 transition"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      <ProductMediaModal
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading Shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}

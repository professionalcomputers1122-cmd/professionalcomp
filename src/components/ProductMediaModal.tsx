"use client";

import React, { useEffect, useState } from "react";
import { X, PlayCircle, Image as ImageIcon, ShoppingCart, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Product } from "@/data/mockData";

interface ProductMediaModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

/** Interactive gallery & showcase video modal for shop products. */
export default function ProductMediaModal({
  product,
  onClose,
  onAddToCart,
}: ProductMediaModalProps) {
  const photos = product?.gallery?.length
    ? product.gallery
    : product
    ? [product.image]
    : [];

  const [mode, setMode] = useState<"video" | "photo">("video");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (!product) return;
    setMode(product.video ? "video" : "photo");
    setActivePhotoIndex(0);
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Media Viewer (Video + Photos) */}
        <div className="md:col-span-7 bg-[#f8fafc] p-4 sm:p-5 flex flex-col gap-3 border-b md:border-b-0 md:border-r border-slate-200">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-black relative flex items-center justify-center">
            {mode === "video" && product.video ? (
              <video
                src={product.video}
                poster={product.image}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={photos[activePhotoIndex] || product.image}
                alt={`${product.name} view ${activePhotoIndex + 1}`}
                className="w-full h-full object-contain bg-white"
              />
            )}
          </div>

          {/* Media Selector Thumbnails */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {product.video && (
              <button
                type="button"
                onClick={() => setMode("video")}
                className={`h-14 px-3 rounded-lg border text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
                  mode === "video"
                    ? "border-[#0b63e5] bg-[#eef4ff] text-[#0b63e5]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <PlayCircle className="w-4 h-4 shrink-0" />
                <span>Product Video</span>
              </button>
            )}

            {photos.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => {
                  setMode("photo");
                  setActivePhotoIndex(idx);
                }}
                aria-label={`View photo ${idx + 1}`}
                className={`w-20 h-14 rounded-lg overflow-hidden border shrink-0 transition cursor-pointer bg-white ${
                  mode === "photo" && activePhotoIndex === idx
                    ? "border-[#0b63e5] ring-2 ring-[#0b63e5]/30"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details Column */}
        <div className="md:col-span-5 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#eef4ff] text-[#0b63e5] text-[10px] font-bold uppercase tracking-wider">
                {product.badge || product.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product preview"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-lg font-extrabold text-[#0f1e3a] leading-snug mb-2">
              {product.name}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              {product.specs}
            </p>

            {product.compatibility && (
              <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-3 mb-3">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#0b63e5]" />
                  <span>Compatible Models</span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  {product.compatibility}
                </p>
              </div>
            )}

            <div className="flex items-baseline gap-2.5 mb-1">
              <span className="text-2xl font-extrabold text-[#0f1e3a]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                {product.discountPercent}% OFF
              </span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0b63e5] shrink-0" />
              <span>OEM Warranty Coverage • Local Pickup &amp; Courier Ready</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex-1 py-2.5 rounded-lg bg-[#09152b] hover:bg-[#0b63e5] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === "video" ? "photo" : product.video ? "video" : "photo")}
              className="px-3 py-2.5 rounded-lg border border-slate-200 hover:border-[#0b63e5] text-xs font-bold text-[#0f1e3a] flex items-center gap-1.5 transition cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#0b63e5]" />
              <span>{mode === "video" ? "Photos" : "Video"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

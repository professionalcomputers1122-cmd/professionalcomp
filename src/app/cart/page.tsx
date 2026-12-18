"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const { cart, cartSubtotal, updateQty, removeFromCart, placePreviewOrder } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    placePreviewOrder();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white rounded-3xl border border-[#dce6f7] p-8 sm:p-10 card-shadow space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
            Order Summary Confirmed!
          </h1>
          <p className="text-sm text-[#4b5e7c]">
            This is a frontend-only localhost preview. Once you connect your Supabase backend, real orders and payments will be stored securely.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="px-6 py-2.5 rounded-full bg-[#0b63e5] text-white font-bold text-sm hover:bg-[#094ec0] transition"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-full border border-[#c7daf8] text-[#0f1e3a] font-bold text-sm hover:bg-[#eef4ff] transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f1e3a]">
            Your Shopping <span className="text-[#0b63e5]">Cart</span>
          </h1>
          <p className="text-sm text-[#4b5e7c]">
            Review your items before proceeding to checkout
          </p>
        </div>
        <Link
          href="/shop"
          className="text-sm font-bold text-[#0b63e5] hover:underline"
        >
          &larr; Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#dce6f7] p-12 text-center card-shadow space-y-4">
          <ShoppingBag className="w-12 h-12 text-[#0b63e5] mx-auto opacity-80" />
          <h2 className="text-xl font-bold text-[#0f1e3a]">Your cart is empty</h2>
          <p className="text-sm text-[#4b5e7c]">
            Browse laptops, desktops, monitors, and accessories in our shop.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b63e5] text-white font-bold text-sm hover:bg-[#094ec0] transition"
          >
            <span>Explore Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#dce6f7] p-4 sm:p-5 card-shadow flex flex-col sm:flex-row items-center gap-5"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-20 object-contain rounded-xl bg-white border border-slate-100 p-1"
                />
                <div className="flex-1 text-center sm:text-left">
                  <div className="text-xs font-semibold text-[#0b63e5]">{product.category}</div>
                  <h3 className="font-bold text-base text-[#0f1e3a]">{product.name}</h3>
                  <p className="text-xs text-[#4b5e7c] mt-0.5">{product.specs}</p>
                </div>
                <div className="flex items-center gap-2 bg-[#f4f7fc] rounded-xl px-2 py-1 border border-[#dce6f7]">
                  <button
                    onClick={() => updateQty(product.id, -1)}
                    className="p-1.5 rounded-lg hover:bg-white text-[#0f1e3a] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold">{quantity}</span>
                  <button
                    onClick={() => updateQty(product.id, 1)}
                    className="p-1.5 rounded-lg hover:bg-white text-[#0f1e3a] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-right min-w-[100px]">
                  <div className="text-base font-extrabold text-[#0f1e3a]">
                    ₹{(product.price * quantity).toLocaleString("en-IN")}
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="inline-flex items-center gap-1 text-xs text-red-500 hover:underline mt-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#dce6f7] p-6 card-shadow space-y-4">
            <h2 className="text-lg font-extrabold text-[#0f1e3a]">Order Summary</h2>
            <div className="space-y-2.5 text-sm border-b border-[#e5edf9] pb-4">
              <div className="flex justify-between text-[#4b5e7c]">
                <span>Subtotal</span>
                <span className="font-bold text-[#0f1e3a]">
                  ₹{cartSubtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-[#4b5e7c]">
                <span>Delivery</span>
                <span className="font-bold text-emerald-600">FREE</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-base font-extrabold text-[#0f1e3a]">
              <span>Total</span>
              <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              Proceed to Checkout (Preview) &rarr;
            </button>
            <p className="text-[11px] text-center text-[#4b5e7c]">
              Frontend preview mode — no real payment is charged.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

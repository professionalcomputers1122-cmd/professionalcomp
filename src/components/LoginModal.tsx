"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function LoginModal() {
  const router = useRouter();
  const { isLoginOpen, closeLogin, loginDemoUser } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isLoginOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginDemoUser(email.trim());
    router.push("/dashboard");
  };

  const handleDemoLogin = () => {
    loginDemoUser("arun.kumar@example.com");
    router.push("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#dce6f7] relative">
        <button
          onClick={closeLogin}
          aria-label="Close login modal"
          className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#eef4ff] flex items-center justify-center text-[#0b63e5]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0f1e3a]">
              Customer Portal Login
            </h2>
            <p className="text-xs text-[#4b5e7c]">
              Frontend UI Preview — Supabase Auth will connect here later
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d2d4a] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1d2d4a] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter any password for preview"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white font-semibold text-sm shadow-sm transition cursor-pointer"
          >
            Sign In &amp; Open Dashboard &rarr;
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-[#eaf1fb] text-center">
          <button
            type="button"
            onClick={handleDemoLogin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#eef4ff] hover:bg-[#dce9ff] text-[#0b63e5] text-xs font-bold transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Demo Customer Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}

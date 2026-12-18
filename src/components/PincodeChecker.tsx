"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  XCircle,
  Truck,
  ArrowRight,
  X,
  Search,
} from "lucide-react";

interface PincodeResult {
  pincode: string;
  available: boolean;
  headline: string;
  detail: string;
  eta: string;
}

// Tiruvallur district 600-series suburban pincodes (Avadi, Ambattur, Poonamallee, Redhills, etc.)
const DISTRICT_600_PINCODES = new Set([
  "600052",
  "600053",
  "600054",
  "600055",
  "600056",
  "600058",
  "600062",
  "600066",
  "600067",
  "600071",
  "600072",
  "600076",
  "600077",
  "600080",
  "600095",
  "600098",
  "600099",
  "600103",
  "600109",
  "600110",
  "600120",
  "600124",
]);

function isServiceableDoorstepPincode(pin: string): boolean {
  if (!/^\d{6}$/.test(pin)) return false;

  // Core district series: 601xxx (Ponneri/Gummidipoondi), 602xxx (Central/Uthukottai/Tirunindravur),
  // 6312xx-6313xx (Kadambathur/Tiruttani/Pallipattu), plus overlapping 600xxx suburban codes
  if (/^601\d{3}$/.test(pin)) return true;
  if (/^602\d{3}$/.test(pin)) return true;
  if (/^631[23]\d{2}$/.test(pin)) return true;
  if (DISTRICT_600_PINCODES.has(pin)) return true;

  return false;
}

function evaluatePincode(pin: string): PincodeResult {
  if (isServiceableDoorstepPincode(pin)) {
    return {
      pincode: pin,
      available: true,
      headline: "Doorstep Service Available!",
      detail:
        "Certified technician visit is available at this pincode for laptops, desktops & IT support.",
      eta: "30 to 40 mins",
    };
  }

  return {
    pincode: pin,
    available: false,
    headline: "Doorstep Service Not Available",
    detail:
      "On-site doorstep visits are not available in this pincode. Remote IT support and online orders remain available.",
    eta: "Remote Support Only",
  };
}

export default function PincodeChecker({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PincodeResult | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pc_checked_pincode");
      if (saved && /^\d{6}$/.test(saved)) {
        setPincode(saved);
        setResult(evaluatePincode(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const runCheck = (pinInput: string) => {
    const clean = pinInput.replace(/\D/g, "").slice(0, 6);
    setPincode(clean);
    if (clean.length !== 6) {
      setError("Please enter a valid 6-digit pincode.");
      setResult(null);
      return;
    }
    setError(null);
    const evaluated = evaluatePincode(clean);
    setResult(evaluated);
    try {
      localStorage.setItem("pc_checked_pincode", clean);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCheck(pincode);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 rounded-full transition cursor-pointer whitespace-nowrap ${
          compact
            ? "w-full justify-between px-3.5 py-2.5 bg-[#eef4ff] text-[#0f1e3a] border border-[#d6e4fb] text-xs font-bold"
            : "px-3 py-1 bg-white/15 hover:bg-white/25 border border-blue-300/30 text-white text-xs font-semibold"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <MapPin
            className={`w-3.5 h-3.5 shrink-0 ${
              compact ? "text-[#0b63e5]" : "text-blue-300"
            }`}
          />
          {result ? (
            <span>
              Pincode: <strong>{result.pincode}</strong>{" "}
              <span
                className={
                  result.available
                    ? compact
                      ? "text-emerald-600"
                      : "text-emerald-300"
                    : compact
                    ? "text-amber-600"
                    : "text-amber-300"
                }
              >
                {result.available ? "• Available" : "• Unavailable"}
              </span>
            </span>
          ) : (
            <span>Check Doorstep Pincode</span>
          )}
        </span>
      </button>

      {open && (
        <div
          className={`absolute ${
            compact ? "left-0 right-0" : "right-0 w-80 sm:w-96"
          } top-full mt-2 z-50 bg-white text-[#0f1e3a] rounded-2xl border border-[#dce6f7] shadow-2xl p-4 sm:p-5 whitespace-normal`}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="text-sm font-extrabold text-[#0f1e3a] flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#0b63e5]" />
                <span>Check Doorstep Availability</span>
              </h3>
              <p className="text-[11px] text-[#4b5e7c] mt-0.5">
                Enter your 6-digit pincode to verify doorstep technician availability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close pincode checker"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <MapPin className="w-4 h-4 text-[#0b63e5] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) =>
                  setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter 6-digit pincode"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#d6e2f5] text-sm font-semibold text-[#0f1e3a] outline-none focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold flex items-center gap-1 transition cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Check</span>
            </button>
          </form>

          {/* Sample Serviceable Pincodes */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-[#4b5e7c] font-medium">Check sample:</span>
            {["602001", "602024", "601204", "600054"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => runCheck(sample)}
                className="px-2 py-0.5 rounded-full bg-[#eef4ff] hover:bg-[#dce9ff] text-[#0b63e5] font-bold cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-3 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </div>
          )}

          {result && (
            <div
              className={`mt-3.5 rounded-xl p-3.5 border space-y-2 ${
                result.available
                  ? "bg-emerald-50/70 border-emerald-200"
                  : "bg-amber-50/70 border-amber-200"
              }`}
            >
              <div className="flex items-start gap-2">
                {result.available ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-extrabold text-[#0f1e3a]">
                    {result.headline}
                  </div>
                  <p className="text-[11px] text-[#4b5e7c] mt-0.5 leading-relaxed">
                    {result.detail}
                  </p>
                  <div
                    className={`text-[11px] font-bold mt-1 ${
                      result.available ? "text-[#0b63e5]" : "text-amber-700"
                    }`}
                  >
                    {result.available
                      ? `Estimated Arrival (ETA): ${result.eta}`
                      : `Service Option: ${result.eta}`}
                  </div>
                  {result.available && (
                    <p className="text-[10px] text-slate-500 mt-1 leading-snug italic">
                      Note: Arrival time is an estimated time (ETA) based on distance, duration &amp; technician availability — not a fixed duration.
                    </p>
                  )}
                </div>
              </div>

              {result.available && (
                <Link
                  href={`/book-doorstep?pincode=${result.pincode}`}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold transition"
                >
                  <span>Book Doorstep Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Home,
  Zap,
  CalendarCheck,
  User,
  Phone,
  Laptop,
  Wrench,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Headphones,
  Award,
  Globe,
  Handshake,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, ServiceTicket } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";
import CalendarDatePicker from "@/components/CalendarDatePicker";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";

function BookDoorstepContent() {
  const searchParams = useSearchParams();
  const { createBookingTicket } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [deviceType, setDeviceType] = useState("");
  const [serviceRequired, setServiceRequired] = useState("");
  const [address, setAddress] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [confirmedTicket, setConfirmedTicket] = useState<ServiceTicket | null>(null);

  useEffect(() => {
    const prefillService = searchParams.get("service");
    if (prefillService) {
      setServiceRequired(prefillService);
    }
    const prefillPin = searchParams.get("pincode");
    if (prefillPin && /^\d{6}$/.test(prefillPin)) {
      setAddress((prev) => (prev ? prev : `Pincode ${prefillPin} - `));
    }
  }, [searchParams]);

  // Compute live wizard step progress based on filled fields
  const activeStep = confirmedTicket
    ? 4
    : preferredDate && preferredTime
    ? 3
    : deviceType || serviceRequired
    ? 2
    : 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = createBookingTicket({
      name: fullName,
      phone,
      deviceType: deviceType || "Laptop",
      serviceRequired: serviceRequired || "General Diagnostics",
      address,
      preferredDate,
      preferredTime,
    });
    setConfirmedTicket(ticket);
  };

  const resetForm = () => {
    setConfirmedTicket(null);
    setFullName("");
    setPhone("");
    setDeviceType("");
    setServiceRequired("");
    setAddress("");
    setPreferredDate("");
    setPreferredTime("");
  };

  return (
    <div className="bg-[#f4f7fc]">
      {/* Hero Banner */}
      <section className="hero-gradient border-b border-[#dde8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#d6e4fb] text-xs font-semibold text-[#1d3969]">
                <ShieldCheck className="w-4 h-4 text-[#0b63e5]" />
                <span>Doorstep Service – Made Easy</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold text-[#0f1e3a] leading-tight">
                Book Door Step{" "}
                <span className="text-[#0b63e5]">Service</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#4b5e7c] leading-relaxed">
                Request professional IT support at your doorstep. Fast, reliable and hassle-free.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs sm:text-sm font-bold text-[#1d2d4a]">
                <span className="flex items-center gap-2">
                  <Home className="w-5 h-5 text-[#0b63e5]" />
                  <span>At Your Doorstep</span>
                </span>
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#0b63e5]" />
                  <span>Quick Response</span>
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#0b63e5]" />
                  <span>Trusted Technicians</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-white bg-white">
                <img
                  src="/images/tech-laptop-repair.jpg"
                  alt="Technician repairing laptop at customer doorstep"
                  className="w-full h-[220px] sm:h-[250px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <div className="font-script text-3xl text-[#0b63e5] leading-tight -rotate-6">
                We Come
                <span className="block underline decoration-blue-400/70 underline-offset-4">
                  to You!
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Stepper + Booking Form Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-4 pb-10 relative z-10">
        <div className="bg-white rounded-3xl border border-[#dce6f7] card-shadow p-5 sm:p-8">
          {/* 4-Step Progress Bar */}
          <div className="max-w-4xl mx-auto mb-8 pb-6 border-b border-[#eaf1fb]">
            <div className="grid grid-cols-4 gap-2 text-center relative">
              {[
                { num: 1, label: "Your Details" },
                { num: 2, label: "Service Details" },
                { num: 3, label: "Date & Time" },
                { num: 4, label: "Confirmation" },
              ].map((step) => {
                const isCurrent = activeStep === step.num;
                const isDone = activeStep > step.num;
                return (
                  <div key={step.num} className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition ${
                        isCurrent || isDone
                          ? "bg-[#0b63e5] text-white shadow-md shadow-blue-500/25"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {isDone ? "✓" : step.num}
                    </div>
                    <span
                      className={`mt-2 text-xs sm:text-sm font-bold ${
                        isCurrent ? "text-[#0b63e5] border-b-2 border-[#0b63e5] pb-1" : "text-[#4b5e7c]"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form or Confirmation */}
            <div className="lg:col-span-7">
              {confirmedTicket ? (
                <div className="bg-[#f4f8ff] rounded-2xl border border-[#cde0fc] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a]">
                        Doorstep Service Booked!
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4b5e7c]">
                        Save your ticket ID below to track real-time technician updates.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-[#dce6f7] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-[#4b5e7c]">Ticket Number</div>
                      <div className="font-extrabold text-[#0b63e5] text-base">
                        #{confirmedTicket.ticketId}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#4b5e7c]">Scheduled Slot</div>
                      <div className="font-bold text-[#0f1e3a]">
                        {confirmedTicket.serviceDate} {confirmedTicket.estimatedTime}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#4b5e7c]">Device</div>
                      <div className="font-bold text-[#0f1e3a]">{confirmedTicket.device}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#4b5e7c]">Service Requested</div>
                      <div className="font-bold text-[#0f1e3a]">{confirmedTicket.problem}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/track-service?ticket=${confirmedTicket.ticketId}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold shadow-md transition"
                    >
                      <span>Track This Ticket</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3 rounded-full bg-white border border-[#c7daf8] text-[#0f1e3a] text-sm font-bold hover:bg-[#eef4ff] transition cursor-pointer"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <CalendarCheck className="w-6 h-6 text-[#0b63e5]" />
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1e3a]">
                      Book Your Service
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4b5e7c] mb-6">
                    Fill in the details below and we&apos;ll get back to you shortly.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter mobile number"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Device Type <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Laptop className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <select
                            required
                            value={deviceType}
                            onChange={(e) => setDeviceType(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm bg-white outline-none focus:border-[#0b63e5]"
                          >
                            <option value="">Select device</option>
                            <option value="Laptop">Laptop</option>
                            <option value="Desktop PC">Desktop PC</option>
                            <option value="All-in-One PC">All-in-One PC</option>
                            <option value="Printer / Scanner">Printer / Scanner</option>
                            <option value="Wi-Fi / Networking">Wi-Fi / Networking</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Service Required <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Wrench className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <select
                            required
                            value={serviceRequired}
                            onChange={(e) => setServiceRequired(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm bg-white outline-none focus:border-[#0b63e5]"
                          >
                            <option value="">Select service</option>
                            <option value="Slow Performance / SSD Upgrade">
                              Slow Performance / SSD Upgrade
                            </option>
                            <option value="OS Installation & Software">
                              OS Installation &amp; Software
                            </option>
                            <option value="Hardware / Screen / Battery Repair">
                              Hardware / Screen / Battery Repair
                            </option>
                            <option value="Data Recovery">Data Recovery</option>
                            <option value="Data Backup & Protection">
                              Data Backup &amp; Protection
                            </option>
                            <option value="Microsoft 365 Setup">Microsoft 365 Setup</option>
                            <option value="Laptop Repair">Laptop Repair</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                        Service Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Enter your complete address"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5] focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Preferred Date <span className="text-red-500">*</span>
                        </label>
                        <CalendarDatePicker
                          value={preferredDate}
                          onChange={(dateStr) => setPreferredDate(dateStr)}
                          placeholder="Select date"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                          Preferred Time <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Clock className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <select
                            required
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm bg-white outline-none focus:border-[#0b63e5]"
                          >
                            <option value="">Select time</option>
                            <option value="09:00 AM - 12:00 PM">Morning (9:00 AM – 12:00 PM)</option>
                            <option value="12:00 PM - 04:00 PM">Afternoon (12:00 PM – 4:00 PM)</option>
                            <option value="04:00 PM - 08:00 PM">Evening (4:00 PM – 8:00 PM)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                      <button
                        type="submit"
                        className="px-7 py-3 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white font-bold text-sm shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Book Service Now &rarr;</span>
                      </button>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#4b5e7c]">
                        <ShieldCheck className="w-4 h-4 text-[#0b63e5]" />
                        Your request is safe &amp; secure
                      </span>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Right Benefits + Help Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#eef4ff] rounded-2xl border border-[#d7e5fb] p-5 sm:p-6">
                <h3 className="text-lg font-extrabold text-[#0f1e3a] mb-4">
                  Our Door Step Service Benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <ul className="sm:col-span-7 space-y-2.5 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                    {[
                      "Professional & Experienced Technicians",
                      "Fast Service at Your Home / Office",
                      "Transparent Pricing",
                      "Service Warranty",
                      "Online Tracking",
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0b63e5] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="sm:col-span-5">
                    <img
                      src="/images/doorstep-illustration.jpg"
                      alt="Technician visiting customer home"
                      className="w-full h-36 object-cover rounded-xl border border-white shadow-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#eef4ff] rounded-2xl border border-[#d7e5fb] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 sm:border-r border-[#d1e0f8] sm:pr-3">
                  <div className="w-10 h-10 rounded-full bg-white text-[#0b63e5] flex items-center justify-center shadow-xs shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#0f1e3a]">Need Help?</div>
                    <div className="text-[11px] text-[#4b5e7c]">Call us for instant support</div>
                    <div className="text-sm font-extrabold text-[#0f1e3a] mt-0.5">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white text-[#0b63e5] flex items-center justify-center shadow-xs shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#0f1e3a]">Service Hours</div>
                    <div className="text-xs font-semibold text-[#1d2d4a] mt-0.5">
                      {COMPANY_INFO.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-item Trust Strip */}
        <div className="mt-6 bg-white rounded-2xl border border-[#dce6f7] p-4 grid grid-cols-2 lg:grid-cols-4 gap-4 card-shadow">
          <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-[#0f1e3a]">
            <Award className="w-5 h-5 text-[#0b63e5] shrink-0" />
            <span>Trusted by 1,500+ Customers</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f1e3a]">
            <GoogleLogo className="w-5 h-5 shrink-0" />
            <span>5/5</span>
            <GoogleStars count={5} />
            <span className="text-xs font-semibold text-[#4b5e7c]">Google Reviews</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-[#0f1e3a]">
            <Globe className="w-5 h-5 text-[#0b63e5] shrink-0" />
            <span>Fast Doorstep &amp; Remote Support</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-[#0f1e3a]">
            <Handshake className="w-5 h-5 text-[#0b63e5] shrink-0" />
            <span>Your Trusted IT Partner</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BookDoorstepPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading Booking Form...</div>}>
      <BookDoorstepContent />
    </Suspense>
  );
}

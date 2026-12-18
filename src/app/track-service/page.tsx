"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Calendar,
  Laptop,
  Wrench,
  Clock,
  Check,
  Settings,
  ClipboardCheck,
  PackageCheck,
  Phone,
  FileText,
  User,
  CheckCircle2,
  Headphones,
  MessageCircle,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, ServiceTicket } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

function TrackServiceContent() {
  const searchParams = useSearchParams();
  const { tickets, openLogin, userEmail } = useStore();
  const [query, setQuery] = useState("1001");
  const [activeTicket, setActiveTicket] = useState<ServiceTicket | null>(
    tickets["1001"] || null
  );
  const [notFoundId, setNotFoundId] = useState<string | null>(null);

  useEffect(() => {
    const paramTicket = searchParams.get("ticket");
    if (paramTicket) {
      const normalized = paramTicket.trim().toUpperCase();
      setQuery(normalized);
      if (tickets[normalized]) {
        setActiveTicket(tickets[normalized]);
        setNotFoundId(null);
      }
    }
  }, [searchParams, tickets]);

  const lookupTicket = (ticketIdInput: string) => {
    const clean = ticketIdInput.trim().toUpperCase().replace(/^#/, "");
    if (!clean) return;
    const found = tickets[clean];
    if (found) {
      setActiveTicket(found);
      setNotFoundId(null);
    } else {
      setActiveTicket(null);
      setNotFoundId(clean);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    lookupTicket(query);
  };

  const stepIcons = [Check, Settings, Wrench, ClipboardCheck, PackageCheck];

  return (
    <div className="bg-[#f4f7fc]">
      {/* Dark Navy Hero Banner */}
      <section className="navy-gradient text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Track Your Service
            </h1>
            <p className="text-sm sm:text-base text-blue-100 max-w-2xl">
              Check the real-time status of your service request and stay updated from diagnosis to delivery.
            </p>
          </div>
          <div className="lg:col-span-4 hidden lg:flex justify-end">
            <div className="w-36 h-24 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Wrench className="w-12 h-12 text-blue-200" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Search Ticket Card */}
        <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow">
          <form
            onSubmit={handleSearch}
            className="flex flex-col lg:flex-row lg:items-center gap-4"
          >
            <div className="flex items-center gap-3.5 shrink-0">
              <div className="w-11 h-11 rounded-full bg-[#0b63e5] text-white flex items-center justify-center shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#0f1e3a]">
                  Enter Your Ticket Number
                </h2>
                <p className="text-xs text-[#4b5e7c]">
                  Find your service status instantly
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  inputMode="numeric"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. 1001"
                  className="flex-1 px-4 py-3 rounded-xl border border-[#d6e2f5] text-sm font-medium outline-none focus:border-[#0b63e5]"
                />
              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>Track Now</span>
              </button>
            </div>
          </form>

          {/* Sample Ticket Quick-Switch Chips */}
          <div className="mt-3 pt-3 border-t border-[#eef3fb] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#4b5e7c] font-semibold">Sample tickets:</span>
            {Object.keys(tickets).map((id) => (
              <button
                key={id}
                onClick={() => {
                  setQuery(id);
                  lookupTicket(id);
                }}
                className={`px-2.5 py-1 rounded-full font-bold transition cursor-pointer ${
                  activeTicket?.ticketId === id
                    ? "bg-[#0b63e5] text-white"
                    : "bg-[#eef4ff] text-[#0b63e5] hover:bg-[#dce9ff]"
                }`}
              >
                #{id}
              </button>
            ))}
          </div>
        </div>

        {/* Main Result + Right Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Ticket Status Card */}
          <div className="lg:col-span-8">
            {notFoundId && !activeTicket ? (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-8 text-center card-shadow space-y-3">
                <h3 className="text-lg font-extrabold text-[#0f1e3a]">
                  Ticket #{notFoundId} Not Found
                </h3>
                <p className="text-sm text-[#4b5e7c]">
                  Try one of the sample tickets above (like <span className="font-bold">1001</span>) or book a new doorstep service to generate a live ticket.
                </p>
                <Link
                  href="/book-doorstep"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0b63e5] text-white text-xs font-bold"
                >
                  Book Doorstep Service &rarr;
                </Link>
              </div>
            ) : activeTicket ? (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 sm:p-7 card-shadow space-y-6">
                {/* Header & Estimated Completion */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#eaf1fb]">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeTicket.statusLabel}
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
                      Ticket #{activeTicket.ticketId}
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-[#4b5e7c]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#0b63e5]" />
                        <div>
                          <div>Service Date</div>
                          <div className="font-bold text-[#0f1e3a]">
                            {activeTicket.serviceDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Laptop className="w-4 h-4 text-[#0b63e5]" />
                        <div>
                          <div>Device</div>
                          <div className="font-bold text-[#0f1e3a]">{activeTicket.device}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Wrench className="w-4 h-4 text-[#0b63e5]" />
                        <div>
                          <div>Problem</div>
                          <div className="font-bold text-[#0f1e3a]">{activeTicket.problem}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#f4f8ff] border border-[#dce6f7] rounded-xl p-4 sm:min-w-[210px]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f1e3a]">
                      <Clock className="w-4 h-4 text-[#0b63e5]" />
                      <span>Estimated Completion</span>
                    </div>
                    <div className="text-base font-extrabold text-[#0b63e5] mt-1">
                      {activeTicket.estimatedCompletion}
                    </div>
                    <div className="text-xs text-[#4b5e7c]">{activeTicket.estimatedTime}</div>
                  </div>
                </div>

                {/* 5-Step Progress Timeline */}
                <div className="py-2">
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
                    {activeTicket.steps.map((step, index) => {
                      const Icon = stepIcons[index] || Check;
                      const isDone = step.status === "completed";
                      const isCurrent = step.status === "current";
                      return (
                        <div
                          key={step.label}
                          className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 relative"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm ${
                              isDone
                                ? "bg-[#0b63e5] text-white"
                                : isCurrent
                                ? "bg-[#0b63e5] text-white ring-4 ring-blue-100"
                                : "bg-slate-200 text-slate-400"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div
                              className={`text-xs font-extrabold ${
                                isDone || isCurrent ? "text-[#0f1e3a]" : "text-slate-400"
                              }`}
                            >
                              {step.label}
                            </div>
                            {step.timestamp && (
                              <div className="text-[11px] text-[#4b5e7c] mt-0.5">
                                {step.timestamp}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Technician Details & Notes */}
                <div className="bg-[#eef4ff] rounded-2xl border border-[#d6e4fb] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-5 flex items-center gap-3.5 md:border-r border-[#cdddf7] md:pr-4">
                    <div className="w-14 h-14 rounded-xl bg-[#072452] text-white flex items-center justify-center shrink-0">
                      <User className="w-7 h-7 text-blue-200" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0b63e5]">
                        Technician Details
                      </div>
                      <div className="text-sm font-extrabold text-[#0f1e3a]">
                        {activeTicket.technicianName}
                      </div>
                      <div className="text-xs text-[#4b5e7c] flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3 text-[#0b63e5]" />
                        <span>{activeTicket.technicianPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0b63e5] mb-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Notes</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#1d2d4a] leading-relaxed">
                      {activeTicket.notes}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="navy-gradient rounded-2xl p-6 text-white shadow-lg space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base">Customer Dashboard</h3>
                  <p className="text-xs text-blue-100">
                    Manage your services and bookings
                  </p>
                </div>
              </div>
              {userEmail ? (
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 rounded-xl bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm flex items-center justify-center gap-1.5 transition"
                >
                  <span>Open Customer Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <button
                  onClick={openLogin}
                  className="w-full py-2.5 rounded-xl bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>Login to Your Account</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 card-shadow">
              <h3 className="text-base font-extrabold text-[#0f1e3a] mb-3.5">
                What You Can Do?
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm font-medium text-[#1d2d4a]">
                {[
                  "View all your service tickets",
                  "Check detailed status & history",
                  "Book new service request",
                  "Manage your profile",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Bottom Support Bar */}
        <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-[#0f1e3a]">Need Help?</div>
              <div className="text-[#0b63e5] font-extrabold">
                Call Us: {COMPANY_INFO.phone}
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/91${COMPANY_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:opacity-85"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-[#0f1e3a]">Chat on WhatsApp</div>
              <div className="text-[#4b5e7c]">Get instant support</div>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-[#0f1e3a]">Email Us</div>
              <div className="text-[#0b63e5] font-semibold break-all">
                {COMPANY_INFO.email}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-[#0f1e3a]">Our Service Areas</div>
              <div className="text-[#4b5e7c]">{COMPANY_INFO.area}</div>
            </div>
          </div>

          <div className="font-script text-2xl text-[#0b63e5] lg:text-right leading-tight">
            Your Satisfaction
            <span className="block underline decoration-blue-400/70">Our Priority</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function TrackServicePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading Service Tracker...</div>}>
      <TrackServiceContent />
    </Suspense>
  );
}

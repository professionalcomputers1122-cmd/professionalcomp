"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Wrench,
  Package,
  ShieldCheck,
  Heart,
  User,
  LogOut,
  PlusCircle,
  ShoppingCart,
  ArrowRight,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  Laptop,
  Calendar,
  Trash2,
  Sparkles,
} from "lucide-react";
import { PRODUCTS, COMPANY_INFO } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

type DashboardTab =
  | "overview"
  | "tickets"
  | "orders"
  | "plans"
  | "wishlist"
  | "profile";

export default function CustomerDashboardPage() {
  const {
    userEmail,
    loginDemoUser,
    logoutDemoUser,
    tickets,
    orders,
    wishlist,
    toggleWishlist,
    addToCart,
    profile,
    updateProfile,
  } = useStore();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [loginInputEmail, setLoginInputEmail] = useState("arun.kumar@example.com");
  const [loginInputPassword, setLoginInputPassword] = useState("preview123");

  // Local state for editing profile form
  const [formProfile, setFormProfile] = useState(profile);

  const ticketList = Object.values(tickets);
  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formProfile);
  };

  // Sign-in gate if user is not logged in yet
  if (!userEmail) {
    return (
      <div className="bg-[#f4f7fc] py-14 px-4 sm:px-6">
        <div className="max-w-lg mx-auto bg-white rounded-3xl border border-[#dce6f7] p-7 sm:p-9 card-shadow space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#0f1e3a]">
                Customer Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-[#4b5e7c]">
                Sign in to view your service tickets, orders, AMC plans, and profile.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginDemoUser(loginInputEmail.trim() || "customer@example.com");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginInputEmail}
                onChange={(e) => setLoginInputEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={loginInputPassword}
                onChange={(e) => setLoginInputPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0b63e5] hover:bg-[#094ec0] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              Sign In &amp; Open Dashboard &rarr;
            </button>
          </form>

          <div className="pt-4 border-t border-[#eaf1fb] text-center space-y-2">
            <p className="text-xs text-[#4b5e7c]">
              Frontend preview mode — no Supabase password check yet.
            </p>
            <button
              onClick={() => loginDemoUser("arun.kumar@example.com")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#eef4ff] hover:bg-[#dce9ff] text-[#0b63e5] text-xs font-bold transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>1-Click Demo Customer Preview</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: {
    id: DashboardTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview", Icon: LayoutDashboard },
    { id: "tickets", label: "Service Tickets", Icon: Wrench, badge: ticketList.length },
    { id: "orders", label: "My Orders", Icon: Package, badge: orders.length },
    { id: "plans", label: "AMC & Rentals", Icon: ShieldCheck },
    { id: "wishlist", label: "Wishlist", Icon: Heart, badge: wishlistProducts.length },
    { id: "profile", label: "Profile & Address", Icon: User },
  ];

  return (
    <div className="bg-[#f4f7fc] pb-14">
      {/* Navy Dashboard Top Header */}
      <section className="navy-gradient text-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-xl font-extrabold text-blue-200 shrink-0">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200">
                <span>Customer Portal</span>
                <span>&bull;</span>
                <span>ID #CUST-1042</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Welcome back, {profile.name}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100">{userEmail}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/book-doorstep"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#072452] hover:bg-blue-50 text-xs sm:text-sm font-bold shadow transition"
            >
              <PlusCircle className="w-4 h-4 text-[#0b63e5]" />
              <span>Book Doorstep Service</span>
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/25 border border-white/30 text-white hover:bg-blue-500/35 text-xs sm:text-sm font-bold transition"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Shop Hardware</span>
            </Link>
            <button
              onClick={logoutDemoUser}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold text-blue-100 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Dashboard Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-[#dce6f7] p-3 card-shadow space-y-1">
            {navItems.map(({ id, label, Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#0b63e5] text-white shadow-sm"
                      : "text-[#1d2d4a] hover:bg-[#eef4ff]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${active ? "text-white" : "text-[#0b63e5]"}`}
                    />
                    <span>{label}</span>
                  </span>
                  {badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#eef4ff] text-[#0b63e5]"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#eaf1fb] px-2 pb-1 text-xs text-[#4b5e7c] space-y-1.5">
              <div className="font-bold text-[#0f1e3a]">Need Quick Help?</div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#0b63e5]" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    {
                      label: "Service Tickets",
                      value: ticketList.length,
                      sub: "1 In Progress",
                      Icon: Wrench,
                      tab: "tickets" as DashboardTab,
                    },
                    {
                      label: "Orders Placed",
                      value: orders.length,
                      sub: "View order history",
                      Icon: Package,
                      tab: "orders" as DashboardTab,
                    },
                    {
                      label: "Active AMC Plan",
                      value: "Standard",
                      sub: "Valid till Dec 2026",
                      Icon: ShieldCheck,
                      tab: "plans" as DashboardTab,
                    },
                    {
                      label: "Saved Wishlist",
                      value: wishlistProducts.length,
                      sub: "Products saved",
                      Icon: Heart,
                      tab: "wishlist" as DashboardTab,
                    },
                  ].map(({ label, value, sub, Icon, tab }) => (
                    <button
                      key={label}
                      onClick={() => setActiveTab(tab)}
                      className="bg-white rounded-2xl border border-[#dce6f7] p-4 card-shadow hover:border-[#0b63e5] transition text-left cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-2xl font-extrabold text-[#0f1e3a]">
                        {value}
                      </div>
                      <div className="text-xs font-bold text-[#1d2d4a] mt-0.5">
                        {label}
                      </div>
                      <div className="text-[11px] text-[#4b5e7c] mt-0.5">{sub}</div>
                    </button>
                  ))}
                </div>

                {/* Recent Service Tickets Card */}
                <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-[#0f1e3a]">
                      Recent Service Tickets
                    </h2>
                    <button
                      onClick={() => setActiveTab("tickets")}
                      className="text-xs font-bold text-[#0b63e5] hover:underline cursor-pointer"
                    >
                      View All &rarr;
                    </button>
                  </div>
                  <div className="space-y-3">
                    {ticketList.slice(0, 3).map((ticket) => (
                      <div
                        key={ticket.ticketId}
                        className="p-4 rounded-xl bg-[#f8fbff] border border-[#e3ecfa] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-extrabold text-sm text-[#0f1e3a]">
                              #{ticket.ticketId}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                              {ticket.statusLabel}
                            </span>
                          </div>
                          <div className="text-xs text-[#4b5e7c]">
                            <span className="font-semibold text-[#1d2d4a]">
                              {ticket.device}
                            </span>{" "}
                            &bull; {ticket.problem}
                          </div>
                        </div>
                        <Link
                          href={`/track-service?ticket=${ticket.ticketId}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold shrink-0 self-start sm:self-auto transition"
                        >
                          <span>Track Status</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Orders & Active Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-base text-[#0f1e3a]">
                        Latest Order
                      </h3>
                      <button
                        onClick={() => setActiveTab("orders")}
                        className="text-xs font-bold text-[#0b63e5] hover:underline cursor-pointer"
                      >
                        All Orders &rarr;
                      </button>
                    </div>
                    {orders[0] && (
                      <div className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e3ecfa] space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-extrabold text-[#0f1e3a]">
                            #{orders[0].orderId}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#0b63e5] font-bold">
                            {orders[0].status}
                          </span>
                        </div>
                        <div className="text-xs text-[#4b5e7c]">
                          {orders[0].items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                        </div>
                        <div className="text-sm font-extrabold text-[#0f1e3a]">
                          ₹{orders[0].total.toLocaleString("en-IN")}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-base text-[#0f1e3a]">
                        Saved Doorstep Address
                      </h3>
                      <button
                        onClick={() => setActiveTab("profile")}
                        className="text-xs font-bold text-[#0b63e5] hover:underline cursor-pointer"
                      >
                        Edit &rarr;
                      </button>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e3ecfa] text-xs space-y-1 text-[#1d2d4a]">
                      <div className="font-extrabold text-sm text-[#0f1e3a]">
                        {profile.name}
                      </div>
                      <div className="flex items-start gap-1.5 text-[#4b5e7c]">
                        <MapPin className="w-3.5 h-3.5 text-[#0b63e5] shrink-0 mt-0.5" />
                        <span>
                          {profile.address}, {profile.city}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#4b5e7c]">
                        <Phone className="w-3.5 h-3.5 text-[#0b63e5]" />
                        <span>{profile.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* SERVICE TICKETS TAB */}
            {activeTab === "tickets" && (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#eaf1fb]">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0f1e3a]">
                      My Service Tickets
                    </h2>
                    <p className="text-xs text-[#4b5e7c]">
                      All doorstep repairs and workshop service requests
                    </p>
                  </div>
                  <Link
                    href="/book-doorstep"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold self-start transition"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Book New Service</span>
                  </Link>
                </div>

                <div className="space-y-4">
                  {ticketList.map((ticket) => (
                    <div
                      key={ticket.ticketId}
                      className="rounded-2xl border border-[#dce6f7] p-4 sm:p-5 bg-[#fafcff] space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-base font-extrabold text-[#0f1e3a]">
                            Ticket #{ticket.ticketId}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {ticket.statusLabel}
                          </span>
                        </div>
                        <Link
                          href={`/track-service?ticket=${ticket.ticketId}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b63e5] hover:underline"
                        >
                          <span>View Live Timeline</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#4b5e7c]">
                        <div className="flex items-center gap-2">
                          <Laptop className="w-4 h-4 text-[#0b63e5]" />
                          <span>
                            Device:{" "}
                            <strong className="text-[#0f1e3a]">{ticket.device}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#0b63e5]" />
                          <span>
                            Date:{" "}
                            <strong className="text-[#0f1e3a]">
                              {ticket.serviceDate}
                            </strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#0b63e5]" />
                          <span>
                            Est:{" "}
                            <strong className="text-[#0f1e3a]">
                              {ticket.estimatedCompletion}
                            </strong>
                          </span>
                        </div>
                      </div>

                      <div className="text-xs text-[#1d2d4a] bg-white rounded-xl p-3 border border-[#e5edf9]">
                        <span className="font-bold text-[#0b63e5]">Technician: </span>
                        {ticket.technicianName} ({ticket.technicianPhone}) &mdash;{" "}
                        {ticket.notes}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#eaf1fb]">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0f1e3a]">
                      My Shop Orders
                    </h2>
                    <p className="text-xs text-[#4b5e7c]">
                      Hardware purchases and accessories orders
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    className="px-4 py-2 rounded-full bg-[#0b63e5] text-white text-xs font-bold"
                  >
                    Browse Shop
                  </Link>
                </div>

                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="rounded-2xl border border-[#dce6f7] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#eef3fb]">
                      <div>
                        <span className="font-extrabold text-sm text-[#0f1e3a]">
                          Order #{order.orderId}
                        </span>
                        <span className="text-xs text-[#4b5e7c] ml-3">
                          Placed: {order.date}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        {order.status}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-contain rounded-lg border border-slate-100"
                          />
                          <div className="flex-1 text-xs sm:text-sm font-bold text-[#0f1e3a]">
                            {item.name}
                            <div className="text-xs font-normal text-[#4b5e7c]">
                              Qty: {item.quantity}
                            </div>
                          </div>
                          <div className="text-sm font-extrabold text-[#0f1e3a]">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#eef3fb] flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#4b5e7c]">Order Total</span>
                      <span className="font-extrabold text-[#0b63e5]">
                        ₹{order.total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* AMC & RENTALS TAB */}
            {activeTab === "plans" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border-2 border-[#0b63e5] p-6 card-shadow space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-xs font-bold">
                      Active AMC Plan
                    </span>
                    <span className="text-xs font-bold text-emerald-600">
                      Active &bull; Auto-Care
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0f1e3a]">
                      Standard AMC Plan
                    </h3>
                    <p className="text-xs text-[#4b5e7c] mt-1">
                      3 Registered Devices &bull; Valid until 31 Dec 2026
                    </p>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#1d2d4a]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0b63e5]" />
                      Remote + Onsite Support Included
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0b63e5]" />
                      Priority Response (4 hrs SLA)
                    </li>
                  </ul>
                  <Link
                    href="/amc"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0b63e5] text-white text-xs font-bold"
                  >
                    <span>Manage or Upgrade Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 card-shadow space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] text-xs font-bold">
                      Device Rentals
                    </span>
                    <span className="text-xs font-semibold text-[#4b5e7c]">
                      Flexible Monthly
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0f1e3a]">
                      Business Laptop Rental
                    </h3>
                    <p className="text-xs text-[#4b5e7c] mt-1">
                      Need temporary laptops or desktop setups for your team or event?
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e3ecfa] text-xs text-[#4b5e7c]">
                    No active rental devices on this account right now. Plans start from{" "}
                    <strong className="text-[#0f1e3a]">₹799 / Month</strong>.
                  </div>
                  <Link
                    href="/rental"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0b63e5] text-[#0b63e5] hover:bg-[#eef4ff] text-xs font-bold transition"
                  >
                    <span>Browse Rental Plans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#eaf1fb]">
                  <h2 className="text-xl font-extrabold text-[#0f1e3a]">
                    Saved Wishlist ({wishlistProducts.length})
                  </h2>
                  <Link
                    href="/shop"
                    className="text-xs font-bold text-[#0b63e5] hover:underline"
                  >
                    Explore Shop &rarr;
                  </Link>
                </div>

                {wishlistProducts.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <Heart className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="text-sm font-bold text-[#0f1e3a]">
                      No saved products yet.
                    </p>
                    <Link
                      href="/shop"
                      className="inline-block px-5 py-2 rounded-full bg-[#0b63e5] text-white text-xs font-bold"
                    >
                      Browse Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistProducts.map((product) => (
                      <div
                        key={product.id}
                        className="rounded-2xl border border-[#dce6f7] p-4 flex items-center gap-4"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-16 object-contain rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm text-[#0f1e3a] truncate">
                            {product.name}
                          </div>
                          <div className="text-sm font-extrabold text-[#0b63e5] mt-0.5">
                            ₹{product.price.toLocaleString("en-IN")}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => addToCart(product)}
                              className="px-3 py-1.5 rounded-lg bg-[#0b63e5] text-white text-xs font-bold cursor-pointer"
                            >
                              Add to Cart
                            </button>
                            <button
                              onClick={() => toggleWishlist(product.id)}
                              aria-label="Remove from wishlist"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 sm:p-6 card-shadow">
                <h2 className="text-xl font-extrabold text-[#0f1e3a] mb-1">
                  Profile &amp; Doorstep Address
                </h2>
                <p className="text-xs text-[#4b5e7c] mb-5">
                  Saved locally in your browser during frontend preview mode.
                </p>

                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formProfile.name}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, name: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formProfile.phone}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, phone: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                      Doorstep Service Address
                    </label>
                    <input
                      type="text"
                      required
                      value={formProfile.address}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, address: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1d2d4a] mb-1.5">
                      City &amp; Pincode
                    </label>
                    <input
                      type="text"
                      required
                      value={formProfile.city}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, city: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e2f5] text-sm outline-none focus:border-[#0b63e5]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold shadow transition cursor-pointer"
                  >
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

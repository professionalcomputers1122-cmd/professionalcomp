"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Home,
  ChevronDown,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import PincodeChecker from "./PincodeChecker";
import { COMPANY_INFO } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount, openLogin, userEmail, logoutDemoUser } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#072452] text-white text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 text-blue-100 hover:text-white transition whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-blue-300" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="hidden sm:inline text-blue-500/50">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 text-blue-100 hover:text-white transition whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-blue-300" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-blue-100 whitespace-nowrap">
            <div className="hidden md:block">
              <PincodeChecker />
            </div>
            <span className="hidden md:inline text-blue-500/50">|</span>
            <Link href="/track-service" className="hover:text-white transition">
              Track Your Service
            </Link>
            <span className="text-blue-500/50">|</span>
            <Link href="/blog" className="hover:text-white transition">
              Blog
            </Link>
            <span className="text-blue-500/50">|</span>
            <Link href="/about" className="hover:text-white transition">
              About
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#e2ebf8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold text-[#1d2d4a] whitespace-nowrap">
            <Link
              href="/"
              className={`flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                isActive("/")
                  ? "bg-[#0b63e5] text-white shadow-sm"
                  : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
              }`}
            >
              <Home className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
              <span>Home</span>
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/services"
                className={`flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                  isActive("/services")
                    ? "bg-[#0b63e5] text-white shadow-sm"
                    : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {openDropdown === "services" && (
                <div className="absolute left-0 top-full pt-1 w-60 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#dce6f7] py-2 text-sm font-medium text-[#1d2d4a]">
                    <Link
                      href="/services"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      All IT Services
                    </Link>
                    <Link
                      href="/book-doorstep?service=Data%20Recovery"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Data Recovery & Backup
                    </Link>
                    <Link
                      href="/book-doorstep?service=Laptop%20Repair"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Laptop & Desktop Repair
                    </Link>
                    <Link
                      href="/book-doorstep?service=Microsoft%20365%20Setup"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Microsoft 365 Solutions
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("shop")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/shop"
                className={`flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                  isActive("/shop")
                    ? "bg-[#0b63e5] text-white shadow-sm"
                    : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {openDropdown === "shop" && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#dce6f7] py-2 text-sm font-medium text-[#1d2d4a]">
                    <Link
                      href="/shop"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      All Products
                    </Link>
                    <Link
                      href="/shop?category=Laptops%20%26%20Notebooks"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Laptops & Notebooks
                    </Link>
                    <Link
                      href="/shop?category=Desktops%20%26%20All-in-Ones"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Desktops & All-in-Ones
                    </Link>
                    <Link
                      href="/shop?category=Monitors%20%26%20Displays"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Monitors & Displays
                    </Link>
                    <Link
                      href="/shop?category=Accessories"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Accessories & Storage
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* AMC & Rental Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("amc")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/amc"
                className={`flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                  isActive("/amc") || isActive("/rental")
                    ? "bg-[#0b63e5] text-white shadow-sm"
                    : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                }`}
              >
                <span>AMC & Rental</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {openDropdown === "amc" && (
                <div className="absolute left-0 top-full pt-1 w-60 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#dce6f7] py-2 text-sm font-medium text-[#1d2d4a]">
                    <Link
                      href="/amc"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      AMC & Maintenance Plans
                    </Link>
                    <Link
                      href="/rental"
                      className="block px-4 py-2 hover:bg-[#eef4ff] hover:text-[#0b63e5]"
                    >
                      Laptop & Desktop Rental
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/book-doorstep"
              className={`px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                isActive("/book-doorstep")
                  ? "bg-[#0b63e5] text-white shadow-sm"
                  : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
              }`}
            >
              Book Door Step
            </Link>

            <Link
              href="/track-service"
              className={`px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                isActive("/track-service")
                  ? "bg-[#0b63e5] text-white shadow-sm"
                  : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
              }`}
            >
              Track Your Service
            </Link>

            <Link
              href="/blog"
              className={`hidden xl:inline-block px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                isActive("/blog")
                  ? "bg-[#0b63e5] text-white shadow-sm"
                  : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
              }`}
            >
              Blog
            </Link>

            <Link
              href="/about"
              className={`hidden xl:inline-block px-2 xl:px-2.5 py-2 rounded-lg transition whitespace-nowrap ${
                isActive("/about")
                  ? "bg-[#0b63e5] text-white shadow-sm"
                  : "hover:bg-[#eef4ff] hover:text-[#0b63e5]"
              }`}
            >
              About
            </Link>
          </nav>

          {/* Right Actions: Cart + Login */}
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f1f6ff] hover:bg-[#e1ecff] text-[#0f1e3a] font-semibold text-sm transition border border-[#d6e4fb]"
            >
              <ShoppingCart className="w-4 h-4 text-[#0b63e5]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#0b63e5] text-white text-xs font-bold">
                {cartCount}
              </span>
            </Link>

            {userEmail ? (
              <Link
                href="/dashboard"
                title={`Open Customer Dashboard (${userEmail})`}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#072452] hover:bg-[#0b63e5] text-white text-sm font-semibold transition whitespace-nowrap"
              >
                <User className="w-4 h-4 text-blue-300" />
                <span>Dashboard</span>
              </Link>
            ) : (
              <button
                onClick={openLogin}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#0b63e5] to-[#0842a8] hover:from-[#0953c4] hover:to-[#07368c] text-white text-sm font-semibold shadow-sm transition cursor-pointer whitespace-nowrap"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#dce6f7] text-[#0f1e3a] hover:bg-[#eef4ff]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#e2ebf8] px-4 py-4 space-y-1.5 text-sm font-semibold">
            <div className="pb-2">
              <PincodeChecker compact />
            </div>
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Our IT Services" },
              { href: "/shop", label: "Shop Computers & Parts" },
              { href: "/amc", label: "AMC & Maintenance Plans" },
              { href: "/rental", label: "Laptop & Desktop Rental" },
              { href: "/book-doorstep", label: "Book Door Step Service" },
              { href: "/track-service", label: "Track Your Service" },
              { href: "/dashboard", label: "Customer Dashboard" },
              { href: "/blog", label: "Blog" },
              { href: "/about", label: "About Us" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg ${
                  isActive(item.href)
                    ? "bg-[#0b63e5] text-white"
                    : "text-[#1d2d4a] hover:bg-[#eef4ff]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#e2ebf8]">
              {userEmail ? (
                <button
                  onClick={() => {
                    logoutDemoUser();
                    setMobileOpen(false);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#072452] text-white font-semibold"
                >
                  Sign Out ({userEmail})
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openLogin();
                  }}
                  className="w-full py-2.5 rounded-full bg-[#0b63e5] text-white font-semibold"
                >
                  Login to Customer Portal
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

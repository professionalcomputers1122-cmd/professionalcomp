import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  HardDrive,
  Database,
  LayoutGrid,
  Wrench,
  Laptop,
  Truck,
  MapPin,
  FileText,
  Headphones,
  Zap,
  Globe,
} from "lucide-react";
import { IT_SERVICES } from "@/data/mockData";

const ICON_MAP = {
  "hard-drive": HardDrive,
  database: Database,
  "shield-check": ShieldCheck,
  grid: LayoutGrid,
  wrench: Wrench,
  laptop: Laptop,
  truck: Truck,
  "map-pin": MapPin,
  "file-text": FileText,
};

export default function ServicesPage() {
  return (
    <div className="bg-[#f8fafc]">
      {/* Corporate Hero Banner */}
      <section className="corporate-light-grid border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white border border-slate-200 text-xs font-bold text-[#0f1e3a] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#0b63e5]" />
                <span>Enterprise &amp; Home IT Partner</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-[#0f1e3a] leading-tight tracking-tight">
                Our IT <span className="text-[#0b63e5]">Services</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-slate-600 max-w-2xl leading-relaxed">
                Complete IT infrastructure, doorstep repair, data recovery, and managed support designed to keep your systems secure and productive.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#1d2d4a]">
                {["Certified Engineers", "Transparent SLA", "Confidential Data Care"].map((point) => (
                  <span key={point} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0b63e5]" />
                    {point}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/book-doorstep"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0b63e5] hover:bg-[#094ec0] text-white text-sm font-bold shadow-xs transition"
                >
                  <span>Get Support Today</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/amc"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-[#0f1e3a] text-sm font-bold transition"
                >
                  <span>View AMC Plans</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 bg-white">
                <img
                  src="/images/tech-laptop-repair.jpg"
                  alt="Professional IT engineer servicing business hardware"
                  className="w-full h-[250px] sm:h-[290px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3x3 Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {IT_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-[#dce6f7] p-6 card-shadow hover:border-[#0b63e5] transition flex items-start gap-4 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#eef4ff] group-hover:bg-[#0b63e5] text-[#0b63e5] group-hover:text-white flex items-center justify-center shrink-0 transition">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-extrabold text-[#0f1e3a] mb-1">
                    {service.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4b5e7c] leading-relaxed mb-3">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b63e5] hover:gap-2.5 transition-all"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Need Immediate Help Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="navy-gradient rounded-2xl px-6 py-6 sm:px-8 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold">Need Immediate Help?</h3>
              <p className="text-xs sm:text-sm text-blue-100">
                Our support team is ready to assist you 24/7.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-blue-100">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-300" />
              Quick Support
            </span>
            <span className="hidden sm:inline text-blue-400/40">|</span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-300" />
              Trusted &amp; Secure
            </span>
            <span className="hidden sm:inline text-blue-400/40">|</span>
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-300" />
              Worldwide Service
            </span>
          </div>

          <Link
            href="/book-doorstep"
            className="px-6 py-2.5 rounded-full bg-white text-[#072452] hover:bg-blue-50 font-bold text-sm transition shrink-0"
          >
            Contact Us &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}

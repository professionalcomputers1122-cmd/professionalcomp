import Link from "next/link";
import {
  Award,
  Users,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { GoogleLogo, GoogleStars } from "@/components/GoogleRatingBadge";

export default function AboutPage() {
  return (
    <div className="bg-[#f4f7fc]">
      <section className="navy-gradient text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-semibold text-blue-100">
              <Award className="w-4 h-4 text-blue-300" />
              {COMPANY_INFO.division}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              About {COMPANY_INFO.name}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed">
              We are your trusted local and business IT partner — offering genuine laptops, desktops, rapid doorstep hardware repair, Annual Maintenance Contracts (AMC), and flexible device rentals across {COMPANY_INFO.area}.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-doorstep"
                className="px-6 py-2.5 rounded-full bg-white text-[#072452] font-bold text-sm hover:bg-blue-50 transition"
              >
                Book Doorstep Service &rarr;
              </Link>
              <Link
                href="/shop"
                className="px-6 py-2.5 rounded-full bg-blue-500/20 border border-white/30 text-white font-bold text-sm hover:bg-blue-500/30 transition"
              >
                Visit Our Shop
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <img
                src="/images/tech-desktop-repair.jpg"
                alt="Professional Computers technical team"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow text-center">
            <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center mx-auto mb-3">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0f1e3a]">1,500+</div>
            <div className="text-xs font-medium text-[#4b5e7c] mt-0.5">
              Happy Customers
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow text-center">
            <div className="w-11 h-11 rounded-xl bg-[#eef4ff] flex items-center justify-center mx-auto mb-3">
              <GoogleLogo className="w-6 h-6" />
            </div>
            <div className="text-2xl font-extrabold text-[#0f1e3a]">5/5</div>
            <div className="mt-1 flex items-center justify-center">
              <GoogleStars count={5} />
            </div>
            <div className="text-xs font-medium text-[#4b5e7c] mt-1">
              Google Reviews
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow text-center">
            <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0f1e3a]">100%</div>
            <div className="text-xs font-medium text-[#4b5e7c] mt-0.5">
              Genuine Parts &amp; Warranty
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow text-center">
            <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0f1e3a]">Pan-India</div>
            <div className="text-xs font-medium text-[#4b5e7c] mt-0.5">
              Doorstep &amp; Remote Support
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 sm:p-8 card-shadow space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
              Why Businesses &amp; Home Users Trust Us
            </h2>
            <p className="text-sm text-[#4b5e7c] leading-relaxed">
              As a division of The Data Dot, Professional Computers combines enterprise-grade IT discipline with friendly, transparent neighbourhood service.
            </p>
            <ul className="space-y-3 text-sm font-medium text-[#1d2d4a]">
              {[
                "Certified technicians for Dell, HP, Lenovo, ASUS, Acer & custom PCs",
                "Transparent pricing before any component replacement",
                "Live online service ticket tracking from diagnosis to delivery",
                "Flexible AMC and monthly rental plans for growing startups",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#0b63e5] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce6f7] p-6 sm:p-8 card-shadow space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
              Get in Touch
            </h2>
            <div className="space-y-4 text-sm text-[#1d2d4a]">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f4f7fc] border border-[#dce6f7]">
                <Phone className="w-5 h-5 text-[#0b63e5]" />
                <div>
                  <div className="text-xs text-[#4b5e7c]">Support Phone</div>
                  <div className="font-bold">{COMPANY_INFO.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f4f7fc] border border-[#dce6f7]">
                <Mail className="w-5 h-5 text-[#0b63e5]" />
                <div>
                  <div className="text-xs text-[#4b5e7c]">Email Address</div>
                  <div className="font-bold">{COMPANY_INFO.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f4f7fc] border border-[#dce6f7]">
                <Clock className="w-5 h-5 text-[#0b63e5]" />
                <div>
                  <div className="text-xs text-[#4b5e7c]">Working Hours</div>
                  <div className="font-bold">{COMPANY_INFO.hours}</div>
                </div>
              </div>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0b63e5] hover:underline"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

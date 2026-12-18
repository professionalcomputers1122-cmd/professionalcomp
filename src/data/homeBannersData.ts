export interface HeroSlide {
  id: string;
  tag: string;
  tagAccent: "red" | "amber" | "emerald" | "blue";
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  bgGradient: string;
  offerNote: string;
}

export interface DualOfferBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  highlightText: string;
  ctaLabel: string;
  href: string;
  image: string;
  gradient: string;
  badgeBg: string;
}

export interface SquareServiceBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  image: string;
  gradient: string;
}

export interface FeaturedServiceCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceValue: string;
  statusBadge: string;
  image: string;
  href: string;
  ctaLabel: string;
}

export const TICKER_ITEMS = [
  "DOORSTEP LAPTOP & DESKTOP SERVICE — 30 TO 40 MINS ETA",
  "DATA RECOVERY & BACKUP PROTECTION FOR HDD, SSD, RAID & NAS",
  "ANNUAL MAINTENANCE CONTRACTS (AMC) STARTING ₹2,999 / YEAR",
  "FLEXIBLE BUSINESS RENTALS STARTING ₹799 / MONTH",
  "MANAGED IT, MICROSOFT 365 & REAL-TIME TICKET TRACKING",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "doorstep-express",
    tag: "30–40 MINS ETA • DOORSTEP",
    tagAccent: "emerald",
    eyebrow: "Professional Computers • Doorstep IT Support",
    title: "Tech Trouble?",
    highlight: "Fixed at Your Doorstep.",
    subtitle:
      "Certified technicians for laptop & desktop repair, SSD/RAM upgrades, OS optimization, and thermal servicing — tracked live from booking to delivery.",
    highlights: [
      "30–40 mins estimated arrival in serviceable pincodes",
      "Transparent upfront pricing & service warranty",
    ],
    ctaLabel: "Book Doorstep Service",
    ctaHref: "/book-doorstep",
    secondaryLabel: "Track Ticket",
    secondaryHref: "/track-service",
    image: "/images/tech-laptop-repair.jpg",
    bgGradient: "from-[#061838] via-[#092d69] to-[#0b63e5]",
    offerNote: "Available Mon – Sat, 9:00 AM – 8:00 PM",
  },
  {
    id: "amc-maintenance",
    tag: "ZERO-DOWNTIME IT CARE",
    tagAccent: "amber",
    eyebrow: "Annual Maintenance Contracts (AMC)",
    title: "Keep Your Business",
    highlight: "Always Online.",
    subtitle:
      "Preventive health checks, remote & onsite support, and 2-hr to 4-hr priority response for offices and home workstations.",
    highlights: [
      "Preventive maintenance & annual health reporting",
      "Flexible Basic, Standard, Premium & Enterprise SLAs",
    ],
    ctaLabel: "View AMC Plans",
    ctaHref: "/amc",
    secondaryLabel: "All IT Services",
    secondaryHref: "/services",
    image: "/images/tech-desktop-repair.jpg",
    bgGradient: "from-[#091326] via-[#0f2957] to-[#1a4bb8]",
    offerNote: "Plans Starting ₹2,999 / Year",
  },
  {
    id: "business-rentals",
    tag: "FLEXIBLE MONTHLY TENURE",
    tagAccent: "blue",
    eyebrow: "Laptop & Desktop Rental Solutions",
    title: "Scale Your Team",
    highlight: "From ₹799 / Month.",
    subtitle:
      "Deploy business-ready Core i5 & Core i7 laptops and complete desktop setups for projects, training events, and offices with maintenance included.",
    highlights: [
      "Zero heavy upfront cost — pay monthly & upgrade anytime",
      "Priority technical support & quick swap coverage",
    ],
    ctaLabel: "Explore Rentals",
    ctaHref: "/rental",
    secondaryLabel: "Book Rental",
    secondaryHref: "/rental#rental-plans",
    image: "/images/hero-devices.jpg",
    bgGradient: "from-[#081b3b] via-[#0b3578] to-[#1e40af]",
    offerNote: "Ideal for Startups, Teams & Events",
  },
  {
    id: "data-recovery-managed",
    tag: "DATA & CLOUD SOLUTIONS",
    tagAccent: "red",
    eyebrow: "Data Recovery • Backup • Microsoft 365",
    title: "Protect & Recover",
    highlight: "Critical Business Data.",
    subtitle:
      "Clean sector-level recovery from HDD, SSD, RAID & NAS drives, automated backups, and Microsoft 365 email, Teams & SharePoint setup.",
    highlights: [
      "100% confidential handling for personal & enterprise drives",
      "Managed IT security, MFA & cloud backup protection",
    ],
    ctaLabel: "Request Data Recovery",
    ctaHref: "/book-doorstep?service=Data%20Recovery",
    secondaryLabel: "Explore IT Services",
    secondaryHref: "/services",
    image: "/images/doorstep-illustration.jpg",
    bgGradient: "from-[#072452] via-[#0a3c8f] to-[#0284c7]",
    offerNote: "100% Confidential • Enterprise Standards",
  },
];

export const DUAL_SERVICE_BANNERS: DualOfferBanner[] = [
  {
    id: "doorstep-repair-banner",
    badge: "01 • DOORSTEP SERVICE",
    title: "Laptop & PC Repair at Your Place",
    subtitle: "Thermal tune-up, OS optimization, screen, battery & SSD upgrades",
    highlightText: "30–40 Mins ETA • Live Tracking",
    ctaLabel: "Book Visit",
    href: "/book-doorstep",
    image: "/images/doorstep-illustration.jpg",
    gradient: "from-[#0a2c61] via-[#0b63e5] to-[#2563eb]",
    badgeBg: "bg-emerald-400 text-[#052e16]",
  },
  {
    id: "amc-care-banner",
    badge: "02 • ZERO-DOWNTIME IT",
    title: "Annual Maintenance (AMC) Plans",
    subtitle: "Preventive checkups, remote + onsite support & 4-hr priority SLA",
    highlightText: "Plans from ₹2,999 / Year",
    ctaLabel: "View AMC Plans",
    href: "/amc",
    image: "/images/tech-desktop-repair.jpg",
    gradient: "from-[#0c1b3a] via-[#172c5e] to-[#0b4fb5]",
    badgeBg: "bg-amber-400 text-[#0f172a]",
  },
  {
    id: "data-recovery-banner",
    badge: "03 • DATA PROTECTION",
    title: "Data Recovery & Backup Solutions",
    subtitle: "Recover deleted or formatted files from HDD, SSD, RAID & NAS",
    highlightText: "Safe & Confidential Lab Care",
    ctaLabel: "Book Recovery",
    href: "/book-doorstep?service=Data%20Recovery",
    image: "/images/tech-laptop-repair.jpg",
    gradient: "from-[#071f46] via-[#0b3578] to-[#1252b5]",
    badgeBg: "bg-cyan-300 text-[#082f49]",
  },
  {
    id: "rental-solutions-banner",
    badge: "04 • FLEXIBLE RENTALS",
    title: "Laptop & Desktop Rental Plans",
    subtitle: "Short & long-term systems for offices, startups & training events",
    highlightText: "Starting ₹799 / Month",
    ctaLabel: "Explore Rentals",
    href: "/rental",
    image: "/images/hero-devices.jpg",
    gradient: "from-[#062447] via-[#0a4a8f] to-[#0891b2]",
    badgeBg: "bg-white text-[#072452]",
  },
];

export const SQUARE_SERVICE_BANNERS: SquareServiceBanner[] = [
  {
    id: "sq-svc-1",
    badge: "05 • RECOVERY",
    title: "Data Recovery",
    subtitle: "HDD, SSD, RAID & NAS recovery",
    ctaLabel: "Learn More",
    href: "/book-doorstep?service=Data%20Recovery",
    image: "/images/tech-laptop-repair.jpg",
    gradient: "from-[#071f46] to-[#0b63e5]",
  },
  {
    id: "sq-svc-2",
    badge: "06 • CLOUD SUITE",
    title: "Microsoft 365",
    subtitle: "Business Email, Teams & Security",
    ctaLabel: "Get Setup",
    href: "/book-doorstep?service=Microsoft%20365%20Setup",
    image: "/images/product-desktop-bundle.jpg",
    gradient: "from-[#0a2c61] to-[#1d4ed8]",
  },
  {
    id: "sq-svc-3",
    badge: "07 • LIVE TRACKER",
    title: "Track Your Service",
    subtitle: "5-step repair status by ticket ID",
    ctaLabel: "Track Now",
    href: "/track-service",
    image: "/images/product-monitor.jpg",
    gradient: "from-[#091326] to-[#0b4fb5]",
  },
  {
    id: "sq-svc-4",
    badge: "08 • MANAGED IT",
    title: "Managed IT Care",
    subtitle: "Proactive support for SMBs",
    ctaLabel: "View Services",
    href: "/services",
    image: "/images/tech-desktop-repair.jpg",
    gradient: "from-[#062447] to-[#0284c7]",
  },
];

export const SERVICE_CATEGORY_TILES = [
  { label: "Doorstep Repair", href: "/book-doorstep", iconKey: "truck" as const },
  { label: "Data Recovery", href: "/book-doorstep?service=Data%20Recovery", iconKey: "storage" as const },
  { label: "Data Backup", href: "/book-doorstep?service=Data%20Backup%20%26%20Protection", iconKey: "database" as const },
  { label: "AMC Plans", href: "/amc", iconKey: "shield" as const },
  { label: "Device Rental", href: "/rental", iconKey: "laptop" as const },
  { label: "Microsoft 365", href: "/book-doorstep?service=Microsoft%20365%20Setup", iconKey: "grid" as const },
  { label: "Managed IT", href: "/services", iconKey: "wrench" as const },
  { label: "Track Ticket", href: "/track-service", iconKey: "mapPin" as const },
];

export const FEATURED_SERVICES: FeaturedServiceCard[] = [
  {
    id: "feat-doorstep",
    tag: "DOORSTEP",
    title: "Doorstep Laptop & Desktop Service",
    subtitle: "30–40 mins ETA • Screen, battery, SSD & OS care",
    priceLabel: "Response",
    priceValue: "30–40 Mins ETA",
    statusBadge: "AVAILABLE",
    image: "/images/tech-laptop-repair.jpg",
    href: "/book-doorstep",
    ctaLabel: "Book Door Step",
  },
  {
    id: "feat-amc",
    tag: "POPULAR",
    title: "Annual Maintenance (AMC) Plans",
    subtitle: "Preventive care, remote + onsite & 4-hr SLA",
    priceLabel: "Starts At",
    priceValue: "₹2,999 / Year",
    statusBadge: "PRIORITY SLA",
    image: "/images/tech-desktop-repair.jpg",
    href: "/amc",
    ctaLabel: "View AMC Plans",
  },
  {
    id: "feat-rental",
    tag: "RENTAL",
    title: "Business Laptop & Desktop Rental",
    subtitle: "Core i5 / i7 systems with maintenance included",
    priceLabel: "Starts At",
    priceValue: "₹799 / Month",
    statusBadge: "BUSINESS READY",
    image: "/images/hero-devices.jpg",
    href: "/rental",
    ctaLabel: "View Rental Plans",
  },
  {
    id: "feat-recovery",
    tag: "SECURITY",
    title: "Data Recovery & Managed IT Care",
    subtitle: "HDD, SSD, RAID recovery & Microsoft 365 setup",
    priceLabel: "Support",
    priceValue: "100% Confidential",
    statusBadge: "EXPERT LAB",
    image: "/images/doorstep-illustration.jpg",
    href: "/services",
    ctaLabel: "Explore Services",
  },
];

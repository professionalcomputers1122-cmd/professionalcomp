export interface HeroSlide {
  id: string;
  tag: string;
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
}

export interface SquareServiceBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  image: string;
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
  "100% GENUINE OEM SPARES — LAPTOP SCREENS, BATTERIES, KEYBOARDS & ADAPTERS",
  "DATA RECOVERY & BACKUP PROTECTION FOR HDD, SSD, RAID & NAS",
  "ANNUAL MAINTENANCE CONTRACTS (AMC) STARTING ₹2,999 / YEAR",
  "FLEXIBLE BUSINESS RENTALS STARTING ₹799 / MONTH",
  "MANAGED IT, MICROSOFT 365 & REAL-TIME TICKET TRACKING",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "doorstep-express",
    tag: "DOORSTEP IT SUPPORT",
    eyebrow: "Professional Computers • Field Engineering",
    title: "Enterprise-Grade IT Support",
    highlight: "Delivered to Your Doorstep.",
    subtitle:
      "Certified technicians for laptop & desktop repair, SSD/RAM upgrades, OS optimization, and thermal servicing — tracked live from booking to delivery.",
    highlights: [
      "30–40 mins estimated arrival in serviceable pincodes",
      "Transparent upfront estimates & service warranty",
    ],
    ctaLabel: "Book Doorstep Service",
    ctaHref: "/book-doorstep",
    secondaryLabel: "Track Ticket",
    secondaryHref: "/track-service",
    image: "/images/tech-laptop-repair.jpg",
    offerNote: "Mon – Sat, 9:00 AM – 8:00 PM",
  },
  {
    id: "amc-maintenance",
    tag: "ANNUAL MAINTENANCE (AMC)",
    eyebrow: "Business Continuity & Infrastructure Care",
    title: "Keep Your Systems",
    highlight: "Online With Zero Downtime.",
    subtitle:
      "Scheduled preventive health checks, remote & onsite support, and 2-hr to 4-hr priority SLA response for offices and home workstations.",
    highlights: [
      "Preventive maintenance & annual health reporting",
      "Basic, Standard, Premium & Enterprise SLA tiers",
    ],
    ctaLabel: "View AMC Plans",
    ctaHref: "/amc",
    secondaryLabel: "All IT Services",
    secondaryHref: "/services",
    image: "/images/tech-desktop-repair.jpg",
    offerNote: "Plans Starting ₹2,999 / Year",
  },
  {
    id: "business-rentals",
    tag: "CORPORATE DEVICE RENTALS",
    eyebrow: "Laptop & Desktop Rental Solutions",
    title: "Deploy Ready Workstations",
    highlight: "From ₹799 / Month.",
    subtitle:
      "Equip teams, training batches, and short-term projects with Core i5 & Core i7 laptops and full desktop setups — with maintenance included.",
    highlights: [
      "Zero heavy upfront capex — flexible monthly billing",
      "Priority technical support & hardware swap coverage",
    ],
    ctaLabel: "Explore Rentals",
    ctaHref: "/rental",
    secondaryLabel: "Book Rental",
    secondaryHref: "/rental#rental-plans",
    image: "/images/hero-devices.jpg",
    offerNote: "Ideal for Startups, Teams & Events",
  },
  {
    id: "data-recovery-managed",
    tag: "DATA & CLOUD SECURITY",
    eyebrow: "Data Recovery • Backup • Microsoft 365",
    title: "Protect & Recover",
    highlight: "Critical Business Data.",
    subtitle:
      "Clean sector-level recovery from HDD, SSD, RAID & NAS drives, automated backups, and Microsoft 365 email, Teams & SharePoint deployment.",
    highlights: [
      "Strict confidentiality for personal & corporate drives",
      "Managed IT security, MFA & cloud backup protection",
    ],
    ctaLabel: "Request Data Recovery",
    ctaHref: "/book-doorstep?service=Data%20Recovery",
    secondaryLabel: "Explore IT Services",
    secondaryHref: "/services",
    image: "/images/service-recovery.jpg",
    offerNote: "100% Confidential • Enterprise Standards",
  },
  {
    id: "genuine-spares-banner",
    tag: "GENUINE OEM SPARES",
    eyebrow: "Batteries • Displays • Keyboards • NVMe & Adapters",
    title: "100% Genuine Laptop",
    highlight: "& Desktop Spare Parts.",
    subtitle:
      "Original OEM laptop batteries, FHD IPS screens, backlit keyboards, NVMe SSDs, DDR5 RAM & adapters — supplied with manufacturer warranty & doorstep fitting.",
    highlights: [
      "Original Dell, HP, Lenovo & ASUS replacement spares",
      "Certified engineer fitting & testing warranty included",
    ],
    ctaLabel: "Browse Genuine Spares",
    ctaHref: "/shop?category=Components",
    secondaryLabel: "Book Spare Replacement",
    secondaryHref: "/book-doorstep?service=Spare%20Parts%20Replacement",
    image: "/images/genuine-spares-hero.jpg",
    offerNote: "100% Original Spares • Warranty Backed",
  },
  {
    id: "gaming-upgrade-software",
    tag: "SYSTEM UPGRADES & SOFTWARE",
    eyebrow: "Gaming Upgrades • Antivirus • Genuine OS",
    title: "Gaming System Upgrades",
    highlight: "& Genuine Software Shop.",
    subtitle:
      "Boost performance with custom RTX GPU, DDR5 RAM & NVMe SSD upgrades — plus genuine Bitdefender Antivirus, MS Office & Windows 10 licenses.",
    highlights: [
      "Bitdefender Antivirus, MS Office & Windows 10 Pro",
      "Custom gaming PC builds, cooling & SSD upgrades",
    ],
    ctaLabel: "Shop Software & Upgrades",
    ctaHref: "/shop?category=Software",
    secondaryLabel: "Gaming Upgrades",
    secondaryHref: "/shop?category=Components",
    image: "/images/banner-custom-pc.jpg",
    offerNote: "100% Genuine Digital & Hardware Warranty",
  },
];

export const DUAL_SERVICE_BANNERS: DualOfferBanner[] = [
  {
    id: "doorstep-repair-banner",
    badge: "01 • DOORSTEP SERVICE",
    title: "Doorstep Repair",
    subtitle: "30–40 mins ETA • Laptop & PC care",
    highlightText: "30–40 Mins ETA • Live Ticket Tracking",
    ctaLabel: "Book Visit",
    href: "/book-doorstep",
    image: "/images/tech-laptop-repair.jpg",
  },
  {
    id: "amc-care-banner",
    badge: "02 • ANNUAL MAINTENANCE",
    title: "AMC & Office Care",
    subtitle: "Preventive care • From ₹2,999 / Year",
    highlightText: "Plans Starting ₹2,999 / Year",
    ctaLabel: "View AMC Plans",
    href: "/amc",
    image: "/images/tech-desktop-repair.jpg",
  },
  {
    id: "data-recovery-banner",
    badge: "03 • GENUINE SPARES",
    title: "Genuine Spares",
    subtitle: "OEM batteries, screens & adapters",
    highlightText: "100% Original Warranty-Backed Spares",
    ctaLabel: "Browse Spares",
    href: "/shop?category=Components",
    image: "/images/genuine-spares-card.jpg",
  },
  {
    id: "rental-solutions-banner",
    badge: "04 • CORPORATE RENTALS",
    title: "Laptop & PC Rental",
    subtitle: "Business systems from ₹799 / Month",
    highlightText: "Starting ₹799 / Month • Maintenance Included",
    ctaLabel: "Explore Rentals",
    href: "/rental",
    image: "/images/hero-devices.jpg",
  },
];

export const SQUARE_SERVICE_BANNERS: SquareServiceBanner[] = [
  {
    id: "sq-svc-1",
    badge: "05 • DATA & BACKUP",
    title: "Recovery & Backup",
    subtitle: "HDD, SSD, RAID recovery & backup",
    ctaLabel: "Learn More",
    href: "/book-doorstep?service=Data%20Recovery",
    image: "/images/service-recovery.jpg",
  },
  {
    id: "sq-svc-2",
    badge: "06 • CLOUD SUITE",
    title: "Microsoft 365",
    subtitle: "Business Email, Teams & Security",
    ctaLabel: "Get Setup",
    href: "/book-doorstep?service=Microsoft%20365%20Setup",
    image: "/images/service-m365.jpg",
  },
  {
    id: "sq-svc-3",
    badge: "07 • SYSTEM UPGRADES",
    title: "Gaming & PC Upgrades",
    subtitle: "GPU, DDR5 RAM & NVMe SSD boost",
    ctaLabel: "Explore Upgrades",
    href: "/shop?category=Components",
    image: "/images/banner-custom-pc.jpg",
  },
  {
    id: "sq-svc-4",
    badge: "08 • MANAGED IT",
    title: "Managed IT Care",
    subtitle: "Proactive endpoint & network care",
    ctaLabel: "View Services",
    href: "/services",
    image: "/images/service-managed-it.jpg",
  },
];

export const SERVICE_CATEGORY_TILES = [
  { label: "Doorstep Repair", href: "/book-doorstep", iconKey: "truck" as const },
  { label: "Genuine Spares", href: "/shop?category=Components", iconKey: "package" as const },
  { label: "Recovery & Backup", href: "/book-doorstep?service=Data%20Recovery", iconKey: "storage" as const },
  { label: "AMC Plans", href: "/amc", iconKey: "shield" as const },
  { label: "Device Rental", href: "/rental", iconKey: "laptop" as const },
  { label: "Microsoft 365", href: "/book-doorstep?service=Microsoft%20365%20Setup", iconKey: "grid" as const },
  { label: "Managed IT", href: "/services", iconKey: "wrench" as const },
  { label: "System Upgrades", href: "/shop?category=Components", iconKey: "cpu" as const },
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
    tag: "AMC CARE",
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
    image: "/images/service-recovery.jpg",
    href: "/services",
    ctaLabel: "Explore Services",
  },
];

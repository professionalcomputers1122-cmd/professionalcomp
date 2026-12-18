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
  priceLabel: string;
  priceValue: string;
  statusBadge: string;
  ctaLabel: string;
  href: string;
  image: string;
}

export interface SquareServiceBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceValue: string;
  statusBadge: string;
  ctaLabel: string;
  href: string;
  image: string;
}

export const TICKER_ITEMS = [
  "DOORSTEP LAPTOP & DESKTOP SERVICE — 30 TO 40 MINS ETA",
  "100% OEM SPARES — LAPTOP SCREENS, BATTERIES, KEYBOARDS & ADAPTERS",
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
    tag: "OEM SPARES",
    eyebrow: "Batteries • Displays • Keyboards • NVMe & Adapters",
    title: "100% OEM Laptop",
    highlight: "& Desktop Spare Parts.",
    subtitle:
      "Original OEM laptop batteries, FHD IPS screens, backlit keyboards, NVMe SSDs, DDR5 RAM & adapters — supplied with manufacturer warranty & doorstep fitting.",
    highlights: [
      "Original Dell, HP, Lenovo & ASUS OEM replacement spares",
      "Certified engineer fitting & testing warranty included",
    ],
    ctaLabel: "Browse OEM Spares",
    ctaHref: "/shop?category=Components",
    secondaryLabel: "Book Spare Replacement",
    secondaryHref: "/book-doorstep?service=Spare%20Parts%20Replacement",
    image: "/images/genuine-spares-hero.jpg",
    offerNote: "100% Original Spares • Warranty Backed",
  },
  {
    id: "laptop-desktop-upgrades",
    tag: "SYSTEM UPGRADES & SOFTWARE",
    eyebrow: "Laptop & Desktop Upgrades • Antivirus • Genuine OS",
    title: "Laptop & Desktop Upgrades",
    highlight: "& Genuine Software Shop.",
    subtitle:
      "Boost speed and reliability with NVMe SSD, DDR4/DDR5 RAM & GPU upgrades — plus Bitdefender Antivirus, MS Office & Windows 10 licenses.",
    highlights: [
      "Bitdefender Total Security, MS Office & Windows 10 Pro",
      "High-speed SSD, RAM & thermal performance upgrades",
    ],
    ctaLabel: "Shop Software & Upgrades",
    ctaHref: "/shop?category=Software",
    secondaryLabel: "Laptop & Desktop Upgrades",
    secondaryHref: "/shop?category=Components",
    image: "/images/banner-custom-pc.jpg",
    offerNote: "100% Original Digital & Hardware Warranty",
  },
];

export const DUAL_SERVICE_BANNERS: DualOfferBanner[] = [
  {
    id: "doorstep-repair-banner",
    badge: "01 • DOORSTEP SERVICE",
    title: "Doorstep Repair",
    subtitle: "30–40 mins ETA • Screen, battery, SSD & OS care",
    highlightText: "30–40 Mins ETA • Live Ticket Tracking",
    priceLabel: "Response",
    priceValue: "30–40 Mins ETA",
    statusBadge: "AVAILABLE",
    ctaLabel: "Book Visit",
    href: "/book-doorstep",
    image: "/images/tech-laptop-repair.jpg",
  },
  {
    id: "amc-care-banner",
    badge: "02 • ANNUAL MAINTENANCE",
    title: "AMC & Office Care",
    subtitle: "Preventive checkups, remote + onsite & 4-hr SLA",
    highlightText: "Plans Starting ₹2,999 / Year",
    priceLabel: "Starts At",
    priceValue: "₹2,999 / Year",
    statusBadge: "PRIORITY SLA",
    ctaLabel: "View AMC Plans",
    href: "/amc",
    image: "/images/tech-desktop-repair.jpg",
  },
  {
    id: "oem-spares-banner",
    badge: "03 • OEM SPARES",
    title: "OEM Spares",
    subtitle: "Original batteries, FHD screens, keyboards & adapters",
    highlightText: "100% OEM Warranty-Backed Spares",
    priceLabel: "Quality",
    priceValue: "100% OEM Parts",
    statusBadge: "WARRANTY",
    ctaLabel: "Browse OEM Spares",
    href: "/shop?category=Components",
    image: "/images/genuine-spares-card.jpg",
  },
  {
    id: "rental-solutions-banner",
    badge: "04 • CORPORATE RENTALS",
    title: "Laptop & PC Rental",
    subtitle: "Core i5 / i7 business systems with care included",
    highlightText: "Starting ₹799 / Month • Maintenance Included",
    priceLabel: "Starts At",
    priceValue: "₹799 / Month",
    statusBadge: "BUSINESS READY",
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
    subtitle: "HDD, SSD, RAID recovery & automated backup",
    priceLabel: "Support",
    priceValue: "100% Confidential",
    statusBadge: "EXPERT LAB",
    ctaLabel: "Learn More",
    href: "/book-doorstep?service=Data%20Recovery",
    image: "/images/service-recovery.jpg",
  },
  {
    id: "sq-svc-2",
    badge: "06 • CLOUD SUITE",
    title: "Microsoft 365",
    subtitle: "Business Email, Teams, OneDrive & Security setup",
    priceLabel: "Deployment",
    priceValue: "Managed Setup",
    statusBadge: "CLOUD READY",
    ctaLabel: "Get Setup",
    href: "/book-doorstep?service=Microsoft%20365%20Setup",
    image: "/images/service-m365.jpg",
  },
  {
    id: "sq-svc-3",
    badge: "07 • SYSTEM UPGRADES",
    title: "Laptop & Desktop Upgrades",
    subtitle: "NVMe SSD, DDR4/DDR5 RAM & thermal tuning",
    priceLabel: "Boost",
    priceValue: "SSD • RAM • GPU",
    statusBadge: "UPGRADE PRO",
    ctaLabel: "Explore Upgrades",
    href: "/shop?category=Components",
    image: "/images/banner-custom-pc.jpg",
  },
  {
    id: "sq-svc-4",
    badge: "08 • MANAGED IT",
    title: "Managed IT Care",
    subtitle: "Proactive endpoint, network & server monitoring",
    priceLabel: "Coverage",
    priceValue: "Same-Day SLA",
    statusBadge: "CERTIFIED",
    ctaLabel: "View Services",
    href: "/services",
    image: "/images/service-managed-it.jpg",
  },
];

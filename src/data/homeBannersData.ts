export interface HeroSlide {
  id: string;
  tag: string;
  tagAccent: "red" | "amber" | "emerald" | "blue";
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  bgGradient: string;
  offerNote: string;
}

export interface SidePromo {
  id: string;
  badge: string;
  badgeTone: "red" | "blue" | "amber";
  eyebrow: string;
  title: string;
  specs: string;
  price: string;
  mrp: string;
  discount: string;
  image: string;
  href: string;
  ctaLabel: string;
  theme: "navy" | "indigo";
}

export interface DualOfferBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceHighlight: string;
  ctaLabel: string;
  href: string;
  image: string;
  gradient: string;
  badgeBg: string;
}

export const TICKER_ITEMS = [
  "WINTER TECH FEST LIVE — UP TO 33% OFF LAPTOPS & GEAR",
  "SAME-DAY DOORSTEP REPAIR IN TIRUVALLUR & NEARBY",
  "FLEXIBLE BUSINESS RENTALS STARTING ₹799/MONTH",
  "100% GENUINE PARTS & OFFICIAL BRAND WARRANTY",
  "B2B GST BILLING & ANNUAL AMC PLANS AVAILABLE",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "tech-fest-flagship",
    tag: "SEASONAL TECH FEST",
    tagAccent: "red",
    eyebrow: "Professional Computers • Flagship Offers",
    title: "Built to Perform.",
    highlight: "Up to 33% Off.",
    subtitle:
      "Shop genuine laptops, custom workstations, 100Hz IPS monitors, and NVMe upgrades — backed by local Tiruvallur warranty & setup.",
    ctaLabel: "Shop Tech Deals",
    ctaHref: "/shop",
    secondaryLabel: "Book Doorstep",
    secondaryHref: "/book-doorstep",
    image: "/images/banner-custom-pc.jpg",
    bgGradient: "from-[#061838] via-[#092d69] to-[#0b63e5]",
    offerNote: "GST Billing & Easy Upgrades Included",
  },
  {
    id: "rtx-gaming-laptops",
    tag: "LIMITED DEAL • ₹10,000 OFF",
    tagAccent: "amber",
    eyebrow: "HP Victus & Creator Series",
    title: "RTX Gaming &",
    highlight: "Creator Power.",
    subtitle:
      "Intel Core i5 + RTX 3050 • 16GB RAM • 512GB NVMe SSD. Ready for gaming, CAD, editing, and high-speed workflows.",
    ctaLabel: "Grab ₹69,990 Deal",
    ctaHref: "/shop?category=Laptops%20%26%20Notebooks",
    secondaryLabel: "View All Laptops",
    secondaryHref: "/shop",
    image: "/images/product-laptop-gaming.jpg",
    bgGradient: "from-[#091326] via-[#0f2957] to-[#1a4bb8]",
    offerNote: "Includes Free Setup & Optimization",
  },
  {
    id: "doorstep-express",
    tag: "SAME-DAY SERVICE",
    tagAccent: "emerald",
    eyebrow: "Doorstep IT Support • Live Tracking",
    title: "Tech Trouble?",
    highlight: "Fixed at Home.",
    subtitle:
      "Screen replacements, SSD speed boosts, thermal servicing & data recovery at your doorstep — track your technician live.",
    ctaLabel: "Book Doorstep Visit",
    ctaHref: "/book-doorstep",
    secondaryLabel: "Track Ticket",
    secondaryHref: "/track-service",
    image: "/images/tech-laptop-repair.jpg",
    bgGradient: "from-[#072452] via-[#0a3c8f] to-[#0284c7]",
    offerNote: "Free Diagnosis with Any Repair",
  },
  {
    id: "rentals-and-amc",
    tag: "OFFICE & STARTUP SPECIAL",
    tagAccent: "blue",
    eyebrow: "Rentals & Annual Maintenance",
    title: "Scale Teams",
    highlight: "From ₹799/mo.",
    subtitle:
      "Deploy Core i5 & i7 business laptops on flexible monthly rent or lock in 4-hour priority AMC care starting ₹2,999/year.",
    ctaLabel: "Explore Rentals",
    ctaHref: "/rental",
    secondaryLabel: "AMC Plans",
    secondaryHref: "/amc",
    image: "/images/hero-devices.jpg",
    bgGradient: "from-[#081b3b] via-[#0b3578] to-[#1e40af]",
    offerNote: "Zero Capital Lock-In • Onsite Swap",
  },
];

export const SIDE_PROMOS: { left: SidePromo; right: SidePromo } = {
  left: {
    id: "lenovo-slim-deal",
    badge: "WINTER OFFER • 25% OFF",
    badgeTone: "red",
    eyebrow: "Best-Selling Laptop",
    title: "Lenovo IdeaPad Slim 3",
    specs: "13th Gen i5 • 16GB • 512GB SSD",
    price: "₹42,990",
    mrp: "₹56,990",
    discount: "Save ₹14,000",
    image: "/images/product-laptop-silver.jpg",
    href: "/shop?category=Laptops%20%26%20Notebooks",
    ctaLabel: "Shop Now",
    theme: "navy",
  },
  right: {
    id: "lg-monitor-deal",
    badge: "DISPLAY SALE • 25% OFF",
    badgeTone: "amber",
    eyebrow: "Work & Gaming Display",
    title: "LG 24\" 100Hz IPS Monitor",
    specs: "Full HD IPS • Reader Mode • Dual HDMI",
    price: "₹8,999",
    mrp: "₹11,999",
    discount: "Save ₹3,000",
    image: "/images/product-monitor.jpg",
    href: "/shop?category=Monitors%20%26%20Displays",
    ctaLabel: "Grab Deal",
    theme: "indigo",
  },
};

export const DUAL_OFFER_BANNERS: DualOfferBanner[] = [
  {
    id: "desktop-bundle-offer",
    badge: "OFFICE BUNDLE • 17% OFF",
    title: "Dell Business Desktop Complete Setup",
    subtitle: "Core i5 • 16GB RAM • 512GB SSD • 22\" Monitor + Keyboard & Mouse",
    priceHighlight: "₹38,990 (MRP ₹46,990)",
    ctaLabel: "Shop Desktops",
    href: "/shop?category=Desktops%20%26%20All-in-Ones",
    image: "/images/product-desktop-bundle.jpg",
    gradient: "from-[#071f46] via-[#0b3578] to-[#1252b5]",
    badgeBg: "bg-red-500 text-white",
  },
  {
    id: "doorstep-diagnostic-offer",
    badge: "SAME-DAY DOORSTEP",
    title: "Laptop & PC Repair at Your Place",
    subtitle: "Thermal tune-up, OS optimization, screen & battery replacement",
    priceHighlight: "Live Ticket Tracking • Tiruvallur",
    ctaLabel: "Book Visit",
    href: "/book-doorstep",
    image: "/images/doorstep-illustration.jpg",
    gradient: "from-[#0a2c61] via-[#0b63e5] to-[#2563eb]",
    badgeBg: "bg-emerald-400 text-[#052e16]",
  },
  {
    id: "amc-care-offer",
    badge: "ZERO-DOWNTIME IT",
    title: "Annual Maintenance (AMC) Plans",
    subtitle: "Preventive checkups, remote + onsite support & 4-hr priority SLA",
    priceHighlight: "Plans from ₹2,999 / Year",
    ctaLabel: "View AMC Plans",
    href: "/amc",
    image: "/images/tech-desktop-repair.jpg",
    gradient: "from-[#0c1b3a] via-[#172c5e] to-[#0b4fb5]",
    badgeBg: "bg-amber-400 text-[#0f172a]",
  },
  {
    id: "monitor-wifi-offer",
    badge: "DISPLAY & NETWORKING",
    title: "100Hz IPS Monitors & Wi-Fi 6 Routers",
    subtitle: "LG 24\" Full HD IPS & TP-Link Archer AX55 Gigabit Dual-Band",
    priceHighlight: "Up to 29% Off Today",
    ctaLabel: "Browse Gear",
    href: "/shop?category=Monitors%20%26%20Displays",
    image: "/images/product-monitor.jpg",
    gradient: "from-[#062447] via-[#0a4a8f] to-[#0891b2]",
    badgeBg: "bg-cyan-300 text-[#082f49]",
  },
];

export const SHOP_CATEGORY_TILES = [
  { label: "Laptops", category: "Laptops & Notebooks", iconKey: "laptop" as const, tag: "Hot Deals" },
  { label: "Desktops", category: "Desktops & All-in-Ones", iconKey: "desktop" as const, tag: "Bundles" },
  { label: "Components", category: "Components", iconKey: "cpu" as const, tag: "Genuine" },
  { label: "SSD & Storage", category: "Storage Devices", iconKey: "storage" as const, tag: "27% Off" },
  { label: "Monitors", category: "Monitors & Displays", iconKey: "monitor" as const, tag: "100Hz" },
  { label: "Accessories", category: "Accessories", iconKey: "mouse" as const, tag: "From ₹999" },
  { label: "Networking", category: "Networking", iconKey: "wifi" as const, tag: "Wi-Fi 6" },
  { label: "Printers", category: "Printers & Scanners", iconKey: "printer" as const, tag: "Office" },
];

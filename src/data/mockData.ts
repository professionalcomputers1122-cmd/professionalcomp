export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  image: string;
  gallery?: string[];
  video?: string;
  specs: string;
  compatibility?: string;
  badge?: string;
}

export interface AMCPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  period: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface RentalPlan {
  id: string;
  name: string;
  deviceType: string;
  price: number;
  period: string;
  popular?: boolean;
  image: string;
  features: string[];
}

export interface ServiceTicketStep {
  label: string;
  timestamp?: string;
  status: "completed" | "current" | "pending";
}

export interface ServiceTicket {
  ticketId: string;
  statusLabel: string;
  serviceDate: string;
  device: string;
  problem: string;
  estimatedCompletion: string;
  estimatedTime: string;
  technicianName: string;
  technicianPhone: string;
  notes: string;
  steps: ServiceTicketStep[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  dateDay: string;
  dateMonth: string;
  readTime: string;
  image: string;
}

export const SHOP_CATEGORIES = [
  "All Products",
  "Laptops & Notebooks",
  "Desktops & All-in-Ones",
  "Components",
  "Storage Devices",
  "Monitors & Displays",
  "Accessories",
  "Networking",
  "Printers & Scanners",
  "Software",
  "Others",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "lenovo-ideapad-slim-3",
    name: "Lenovo IdeaPad Slim 3 15IRU8",
    category: "Laptops & Notebooks",
    price: 42990,
    originalPrice: 56990,
    discountPercent: 25,
    rating: 4.6,
    reviews: 120,
    inStock: true,
    image: "/images/product-laptop-silver.jpg",
    specs: "Intel Core i5 13th Gen • 16GB RAM • 512GB NVMe SSD • 15.6\" FHD",
    badge: "Best Seller",
  },
  {
    id: "hp-victus-gaming-15",
    name: "HP Victus Gaming Laptop 15-fa2704TX",
    category: "Laptops & Notebooks",
    price: 69990,
    originalPrice: 79990,
    discountPercent: 13,
    rating: 4.7,
    reviews: 98,
    inStock: true,
    image: "/images/product-laptop-gaming.jpg",
    specs: "Intel Core i5 12th Gen • RTX 3050 4GB • 16GB RAM • 512GB SSD",
  },
  {
    id: "asus-vivobook-15",
    name: "ASUS Vivobook 15 X1504ZA",
    category: "Laptops & Notebooks",
    price: 45990,
    originalPrice: 54990,
    discountPercent: 16,
    rating: 4.5,
    reviews: 75,
    inStock: true,
    image: "/images/product-laptop-silver.jpg",
    specs: "Intel Core i5 12th Gen • 8GB RAM • 512GB SSD • Thin & Light",
  },
  {
    id: "lg-24-ips-monitor",
    name: "LG 24-inch IPS Monitor (24MS500)",
    category: "Monitors & Displays",
    price: 8999,
    originalPrice: 11999,
    discountPercent: 25,
    rating: 4.6,
    reviews: 62,
    inStock: true,
    image: "/images/product-monitor.jpg",
    specs: "24\" Full HD IPS • 100Hz Refresh Rate • Reader Mode • HDMI Dual",
  },
  {
    id: "logitech-m331-mouse",
    name: "Logitech M331 Silent Wireless Mouse",
    category: "Accessories",
    price: 999,
    originalPrice: 1495,
    discountPercent: 33,
    rating: 4.8,
    reviews: 214,
    inStock: true,
    image: "/images/product-desktop-bundle.jpg",
    specs: "90% Noise Reduction • 24-Month Battery • 1000 DPI Optical Tracking",
  },
  {
    id: "dell-optiplex-bundle",
    name: "Dell Business Desktop Complete Setup",
    category: "Desktops & All-in-Ones",
    price: 38990,
    originalPrice: 46990,
    discountPercent: 17,
    rating: 4.7,
    reviews: 54,
    inStock: true,
    image: "/images/product-desktop-bundle.jpg",
    specs: "Core i5 • 16GB RAM • 512GB SSD • 22\" Monitor + Keyboard & Mouse",
  },
  {
    id: "crucial-p3-1tb-nvme",
    name: "Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD",
    category: "Storage Devices",
    price: 5490,
    originalPrice: 7500,
    discountPercent: 27,
    rating: 4.8,
    reviews: 140,
    inStock: true,
    image: "/images/product-desktop-bundle.jpg",
    specs: "Up to 5000MB/s Read • M.2 2280 • 5-Year Manufacturer Warranty",
  },
  {
    id: "tplink-archer-ax55",
    name: "TP-Link Archer AX55 Wi-Fi 6 Router",
    category: "Networking",
    price: 4999,
    originalPrice: 6999,
    discountPercent: 29,
    rating: 4.6,
    reviews: 88,
    inStock: true,
    image: "/images/product-monitor.jpg",
    specs: "AX3000 Dual-Band Gigabit • 4 High-Gain Antennas • HomeShield",
  },
  {
    id: "gaming-system-upgrade-kit",
    name: "Laptop & Desktop Upgrade Pack (GPU + 16GB RAM + 1TB NVMe)",
    category: "Components",
    price: 29990,
    originalPrice: 36990,
    discountPercent: 19,
    rating: 4.9,
    reviews: 64,
    inStock: true,
    image: "/images/banner-custom-pc.jpg",
    specs: "Laptop & Desktop Performance Boost • Free Thermal & Airflow Tuning",
    badge: "Upgrade Kit",
  },
  {
    id: "bitdefender-total-security",
    name: "Bitdefender Total Security (1 Year • 1 Account)",
    category: "Software",
    price: 599,
    originalPrice: 1499,
    discountPercent: 60,
    rating: 4.9,
    reviews: 152,
    inStock: true,
    image: "/images/shop-bitdefender.jpg",
    specs: "1 Year • 1 Account • Real-Time Anti-Ransomware & Web Threat Defense",
    badge: "Antivirus",
  },
  {
    id: "ms-office-home-business",
    name: "Microsoft Office (MS Office) Genuine License",
    category: "Software",
    price: 4999,
    originalPrice: 7999,
    discountPercent: 38,
    rating: 4.8,
    reviews: 118,
    inStock: true,
    image: "/images/product-laptop-silver.jpg",
    specs: "Word, Excel, PowerPoint, Outlook • Instant Digital Activation",
    badge: "MS Office",
  },
  {
    id: "windows-10-pro-license",
    name: "Windows 10 Pro Genuine License Key",
    category: "Software",
    price: 2499,
    originalPrice: 4999,
    discountPercent: 50,
    rating: 4.8,
    reviews: 95,
    inStock: true,
    image: "/images/product-desktop-bundle.jpg",
    specs: "64-Bit Pro Edition • BitLocker & Remote Desktop • Official Activation",
    badge: "OS License",
  },
  {
    id: "oem-laptop-battery-pack",
    name: "OEM Laptop Battery Pack (Dell / HP / Lenovo)",
    category: "Components",
    price: 2890,
    originalPrice: 3990,
    discountPercent: 28,
    rating: 4.8,
    reviews: 112,
    inStock: true,
    image: "/images/genuine-spares-card.jpg",
    specs: "100% OEM Cells • Thermal Protection IC • 1-Year Warranty",
    badge: "OEM Spare",
  },
  {
    id: "oem-fhd-laptop-display",
    name: "OEM 15.6\" FHD IPS Replacement Laptop Screen",
    category: "Components",
    price: 4790,
    originalPrice: 6490,
    discountPercent: 26,
    rating: 4.7,
    reviews: 84,
    inStock: true,
    image: "/images/product-monitor.jpg",
    specs: "1920x1080 Matte IPS • 30-Pin eDP • Zero Dead Pixel Warranty",
    badge: "OEM Display",
  },
  {
    id: "oem-usbc-power-adapter",
    name: "Original 65W USB-C / Barrel Laptop Power Adapter",
    category: "Components",
    price: 1690,
    originalPrice: 2490,
    discountPercent: 32,
    rating: 4.8,
    reviews: 136,
    inStock: true,
    image: "/images/genuine-spares-hero.jpg",
    specs: "Surge & Over-Voltage Protected • Heavy-Duty Cord • 1-Year Warranty",
    badge: "OEM Adapter",
  },
  {
    id: "lenovo-oem-charger-adapter",
    name: "OEM Lenovo 65W Laptop Charger",
    category: "Components",
    price: 680,
    originalPrice: 1299,
    discountPercent: 48,
    rating: 4.8,
    reviews: 124,
    inStock: true,
    image: "/images/shop-lenovo-charger.jpg",
    gallery: [
      "/images/shop-lenovo-charger.jpg",
      "/images/shop-lenovo-charger-pin.jpg",
      "/images/genuine-spares-card.jpg",
    ],
    video: "/videos/lenovo-65w-charger.mp4",
    specs: "20V 3.25A • Pin 4.0×1.7mm • Power Cable Included • 1-Year Warranty",
    compatibility:
      "Lenovo IdeaPad 320s, 330, 510s IKB, IP 520, S145, S340, S540, 130-14/15, 330S, 520S, Yoga 510, 520, 530, S740",
    badge: "OEM Charger",
  },
  {
    id: "tplink-wifi-adapter",
    name: "TP-Link Wi-Fi Adapter",
    category: "Networking",
    price: 899,
    originalPrice: 1299,
    discountPercent: 31,
    rating: 4.7,
    reviews: 96,
    inStock: true,
    image: "/images/shop-wifi-adapter.jpg",
    specs: "Dual-Band USB Wireless Adapter • Fast Setup for Desktop & Laptop",
    badge: "Networking",
  },
  {
    id: "seagate-1tb-external-hdd",
    name: "Seagate 1TB External Hard Disk",
    category: "Storage Devices",
    price: 12500,
    originalPrice: 14999,
    discountPercent: 17,
    rating: 4.9,
    reviews: 148,
    inStock: true,
    image: "/images/shop-external-hdd.jpg",
    specs: "1TB Portable USB 3.0 Backup Drive • Plug & Play Reliability",
    badge: "External HDD",
  },
];

export const AMC_PLANS: AMCPlan[] = [
  {
    id: "basic-amc",
    name: "Basic Plan",
    subtitle: "Essential Support for Your Business",
    price: 2999,
    period: "Year",
    features: [
      "Remote Support",
      "Basic Troubleshooting",
      "Regular Health Check",
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "standard-amc",
    name: "Standard Plan",
    subtitle: "Complete Care for Peace of Mind",
    price: 4999,
    period: "Year",
    popular: true,
    features: [
      "Remote + Onsite Support",
      "Preventive Maintenance",
      "Priority Response (4 hrs)",
    ],
    ctaLabel: "Choose Plan",
  },
  {
    id: "premium-amc",
    name: "Premium Plan",
    subtitle: "Advanced Support for Growing Business",
    price: 7999,
    period: "Year",
    features: [
      "Remote + Onsite Support",
      "Priority Response (2 hrs)",
      "Annual Performance Report",
    ],
    ctaLabel: "Choose Plan",
  },
  {
    id: "enterprise-amc",
    name: "Enterprise Plan",
    subtitle: "Dedicated IT Care for Your Business",
    price: 12999,
    period: "Year",
    features: [
      "24x7 Support",
      "Dedicated Technician",
      "Customized SLA",
    ],
    ctaLabel: "Contact Us",
  },
];

export const RENTAL_PLANS: RentalPlan[] = [
  {
    id: "basic-rental",
    name: "Basic Rental",
    deviceType: "Laptop (from)",
    price: 799,
    period: "Month",
    image: "/images/product-laptop-silver.jpg",
    features: [
      "Core i5 / 8GB / 256GB SSD",
      "Ideal for Work & Study",
      "Flexible Tenure",
    ],
  },
  {
    id: "business-rental",
    name: "Business Rental",
    deviceType: "Laptop (from)",
    price: 1099,
    period: "Month",
    popular: true,
    image: "/images/product-laptop-silver.jpg",
    features: [
      "Core i7 / 16GB / 512GB SSD",
      "For Business & Professionals",
      "Priority Support",
    ],
  },
  {
    id: "premium-rental",
    name: "Premium Rental",
    deviceType: "Laptop (from)",
    price: 1499,
    period: "Month",
    image: "/images/product-laptop-gaming.jpg",
    features: [
      "High Performance Laptop",
      "For Heavy Workloads",
      "Onsite Support",
    ],
  },
  {
    id: "desktop-rental",
    name: "Desktop Rental",
    deviceType: "Desktop (from)",
    price: 899,
    period: "Month",
    image: "/images/product-desktop-bundle.jpg",
    features: [
      "Complete Desktop Setup",
      "Ideal for Office Use",
      "Maintenance Included",
    ],
  },
];

export const IT_SERVICES = [
  {
    id: "data-recovery",
    title: "Data Recovery",
    description: "Recover your lost data from HDD, SSD, RAID, NAS and more.",
    cta: "Learn More",
    href: "/book-doorstep?service=Data%20Recovery",
    iconName: "hard-drive" as const,
  },
  {
    id: "data-backup",
    title: "Data Backup & Protection",
    description: "Secure your valuable data with reliable backup solutions.",
    cta: "Learn More",
    href: "/book-doorstep?service=Data%20Backup%20%26%20Protection",
    iconName: "database" as const,
  },
  {
    id: "managed-it",
    title: "Managed IT Services",
    description: "Proactive IT management for startups and SMBs.",
    cta: "Learn More",
    href: "/amc",
    iconName: "shield-check" as const,
  },
  {
    id: "microsoft-365",
    title: "Microsoft 365 Solutions",
    description: "Work smarter with Microsoft 365 (Email, Teams, SharePoint).",
    cta: "Learn More",
    href: "/book-doorstep?service=Microsoft%20365%20Setup",
    iconName: "grid" as const,
  },
  {
    id: "amc-services",
    title: "AMC Services",
    description: "Annual Maintenance for hassle-free IT support.",
    cta: "Learn More",
    href: "/amc",
    iconName: "wrench" as const,
  },
  {
    id: "rental-services",
    title: "Laptop & Desktop Rental",
    description: "Flexible rental plans for your business and events.",
    cta: "Learn More",
    href: "/rental",
    iconName: "laptop" as const,
  },
  {
    id: "doorstep-service",
    title: "Book Door Step Service",
    description: "Get expert service at your doorstep.",
    cta: "Book Now",
    href: "/book-doorstep",
    iconName: "truck" as const,
  },
  {
    id: "track-service",
    title: "Track Your Service",
    description: "Check the status of your service request in real-time.",
    cta: "Track Now",
    href: "/track-service",
    iconName: "map-pin" as const,
  },
  {
    id: "tech-blog",
    title: "Tech Blog",
    description: "Tips, guides and the latest technology updates.",
    cta: "Read Blog",
    href: "/blog",
    iconName: "file-text" as const,
  },
];

export const INITIAL_TICKETS: Record<string, ServiceTicket> = {
  "1001": {
    ticketId: "1001",
    statusLabel: "Service In Progress",
    serviceDate: "05 Dec 2025",
    device: "Dell Inspiron 15",
    problem: "Slow Performance",
    estimatedCompletion: "Tomorrow, 06 Dec 2025",
    estimatedTime: "(Before 6:00 PM)",
    technicianName: "Ramesh Kumar",
    technicianPhone: "+91 6380488373",
    notes: "Laptop performance issue. Upgrading thermal paste, cleaning fan & optimizing SSD startup.",
    steps: [
      { label: "Request Received", timestamp: "05 Dec, 10:30 AM", status: "completed" },
      { label: "Diagnosis Completed", timestamp: "05 Dec, 01:00 PM", status: "completed" },
      { label: "Service In Progress", timestamp: "05 Dec, 03:15 PM", status: "current" },
      { label: "Testing & Quality Check", status: "pending" },
      { label: "Ready for Delivery", status: "pending" },
    ],
  },
  "1002": {
    ticketId: "1002",
    statusLabel: "Ready for Delivery",
    serviceDate: "03 Dec 2025",
    device: "HP Pavilion x360",
    problem: "Screen Replacement & Hinge Repair",
    estimatedCompletion: "Today, 05 Dec 2025",
    estimatedTime: "(Ready Now)",
    technicianName: "Karthik Raja",
    technicianPhone: "+91 6380488373",
    notes: "FHD IPS panel replaced and tested. Brightness calibration and hinge alignment passed.",
    steps: [
      { label: "Request Received", timestamp: "03 Dec, 09:45 AM", status: "completed" },
      { label: "Diagnosis Completed", timestamp: "03 Dec, 11:30 AM", status: "completed" },
      { label: "Service In Progress", timestamp: "04 Dec, 02:00 PM", status: "completed" },
      { label: "Testing & Quality Check", timestamp: "05 Dec, 10:15 AM", status: "completed" },
      { label: "Ready for Delivery", timestamp: "05 Dec, 12:00 PM", status: "current" },
    ],
  },
  "1003": {
    ticketId: "1003",
    statusLabel: "Diagnosis Completed",
    serviceDate: "05 Dec 2025",
    device: "Custom Office Desktop",
    problem: "No Display / Power Supply Check",
    estimatedCompletion: "07 Dec 2025",
    estimatedTime: "(Before 5:00 PM)",
    technicianName: "Suresh Babu",
    technicianPhone: "+91 6380488373",
    notes: "SMPS voltage drop detected. Replacement 450W PSU approved and queued for installation.",
    steps: [
      { label: "Request Received", timestamp: "05 Dec, 11:00 AM", status: "completed" },
      { label: "Diagnosis Completed", timestamp: "05 Dec, 02:10 PM", status: "current" },
      { label: "Service In Progress", status: "pending" },
      { label: "Testing & Quality Check", status: "pending" },
      { label: "Ready for Delivery", status: "pending" },
    ],
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "recover-deleted-files-win11",
    slug: "how-to-recover-deleted-files-windows-11",
    title: "How to Recover Deleted Files on Windows 11?",
    excerpt: "Accidentally deleted important files? Learn simple ways to recover your data safely before overwriting sectors.",
    category: "Data Recovery",
    dateDay: "05",
    dateMonth: "Dec",
    readTime: "4 min read",
    image: "/images/product-laptop-silver.jpg",
    content: [
      "Accidentally deleting an important document or project folder happens to everyone. The most important first step is to stop writing new files to the drive immediately so Windows does not overwrite the deleted blocks.",
      "Start by checking the Recycle Bin and File History (Settings > System > Storage > Previous Versions). If you use OneDrive, check your cloud Recycle Bin where deleted files stay for up to 30 days.",
      "For formatted partitions, failing SSDs, or clicking hard drives, avoid running aggressive consumer utilities repeatedly—bring the drive to our Data Recovery Lab for clean sector-level imaging.",
    ],
  },
  {
    id: "top-cyber-security-tips",
    slug: "top-cyber-security-tips-home-business",
    title: "Top Cyber Security Tips for Home & Business",
    excerpt: "Protect your devices and data with these essential cybersecurity tips for teams and remote workers.",
    category: "Cyber Security",
    dateDay: "28",
    dateMonth: "Nov",
    readTime: "5 min read",
    image: "/images/hero-devices.jpg",
    content: [
      "Small and medium businesses are increasingly targeted by phishing links and ransomware disguised as invoices or courier notifications.",
      "Enable Multi-Factor Authentication (MFA) on Microsoft 365, Google Workspace, and banking portals, keep Windows Defender & firmware updated, and maintain an offline or immutable cloud backup.",
    ],
  },
  {
    id: "ssd-vs-hdd",
    slug: "ssd-vs-hdd-which-is-better-for-you",
    title: "SSD vs HDD – Which is Better for You?",
    excerpt: "Confused between SSD and HDD? Find out which storage suits your speed, budget, and capacity needs.",
    category: "Laptop Tips",
    dateDay: "20",
    dateMonth: "Nov",
    readTime: "3 min read",
    image: "/images/product-desktop-bundle.jpg",
    content: [
      "Upgrading from a mechanical HDD to an NVMe or SATA SSD is the single fastest way to breathe new life into an older laptop or desktop.",
      "Use an SSD for Windows, apps, and active projects for instant 10-second boot times, and keep an external or secondary HDD for large cold archives like CCTV footage or raw video backups.",
    ],
  },
  {
    id: "keep-laptop-healthy",
    slug: "how-to-keep-your-laptop-healthy-longer",
    title: "How to Keep Your Laptop Healthy for Longer?",
    excerpt: "Simple maintenance habits to extend battery lifespan, prevent thermal throttling, and keep hinges intact.",
    category: "Laptop Care",
    dateDay: "15",
    dateMonth: "Nov",
    readTime: "4 min read",
    image: "/images/tech-laptop-repair.jpg",
    content: [
      "Avoid using laptops directly on soft beds or pillows where lint clogs cooling vents. Clean vents every 6 months and replace dried thermal paste every 18-24 months.",
      "Open the laptop lid from the center rather than the corners to prevent uneven hinge stress on the display bezel.",
    ],
  },
  {
    id: "windows-11-performance",
    slug: "windows-11-performance-tips-tricks",
    title: "Windows 11 Performance Tips & Tricks",
    excerpt: "Make your Windows 11 faster and more responsive with startup cleanup, power plans, and storage sense.",
    category: "IT Support",
    dateDay: "10",
    dateMonth: "Nov",
    readTime: "4 min read",
    image: "/images/product-monitor.jpg",
    content: [
      "Open Task Manager > Startup Apps and disable heavy background launchers you rarely use. Enable Storage Sense to clean temporary update caches automatically.",
      "If your laptop still lags with 8GB RAM during browser-heavy work, a quick 16GB RAM upgrade takes under 15 minutes at your doorstep.",
    ],
  },
  {
    id: "regular-it-maintenance",
    slug: "why-regular-it-maintenance-is-important",
    title: "Why Regular IT Maintenance is Important?",
    excerpt: "Prevent costly hardware downtime and keep office teams productive with scheduled AMC preventive checks.",
    category: "Managed IT",
    dateDay: "05",
    dateMonth: "Nov",
    readTime: "5 min read",
    image: "/images/tech-desktop-repair.jpg",
    content: [
      "Unplanned workstation crashes cost businesses hours of lost productivity. Proactive AMC checks catch failing SMART drives, swollen batteries, and overheating fans before they fail mid-deadline.",
    ],
  },
  {
    id: "choosing-office-rental-laptops",
    slug: "choosing-rental-laptops-for-events-teams",
    title: "How to Choose Rental Laptops for Teams & Events",
    excerpt: "Scaling up a project team or hosting a training workshop? Here is how to pick the right rental configuration.",
    category: "Tech News",
    dateDay: "01",
    dateMonth: "Nov",
    readTime: "3 min read",
    image: "/images/product-laptop-gaming.jpg",
    content: [
      "For tally, billing, and office suites, Core i5 + 8GB RAM laptops offer unmatched value. For developers, CAD, and video editors, opt for Core i7 + 16GB RAM Business Rentals with onsite swap support.",
    ],
  },
  {
    id: "printer-wifi-troubleshooting",
    slug: "quick-fixes-for-wireless-printer-offline",
    title: "Quick Fixes When Your Wi-Fi Printer Goes Offline",
    excerpt: "Stop re-installing drivers every week. Assign a static IP reservation and fix Windows spooler hangs.",
    category: "Tips & Tricks",
    dateDay: "27",
    dateMonth: "Oct",
    readTime: "4 min read",
    image: "/images/hero-devices.jpg",
    content: [
      "Most 'Printer Offline' errors happen because your router assigns a new DHCP IP address after a power cut. Binding the printer's MAC address in your router solves this permanently.",
    ],
  },
];

export const BLOG_CATEGORIES = [
  { name: "Data Recovery", count: 8 },
  { name: "Cyber Security", count: 6 },
  { name: "IT Support", count: 7 },
  { name: "Laptop Tips", count: 5 },
  { name: "Tech News", count: 4 },
  { name: "Tips & Tricks", count: 6 },
];

export const COMPANY_INFO = {
  name: "Professional Computers",
  division: "A Division of The Data Dot",
  phone: "+91 6380488373",
  whatsapp: "6380488373",
  whatsappDisplay: "+91 6380488373",
  email: "pcsupport@theprofessionalcomputers.com",
  area: "Pan-India & Worldwide",
  hours: "Mon – Sat, 9:00 AM – 8:00 PM",
};

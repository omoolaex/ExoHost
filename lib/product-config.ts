// Product names MUST match exactly what is set in WHMCS Admin → Products/Services → Product Name.
// Features and descriptions are marketing copy — update here, not in WHMCS.
//
// showOnSite: false  → product exists in WHMCS but intentionally hidden from the marketing site
// recommended: true  → marks the one plan to visually anchor buying intent (prominent styling)
//
// Icon keys map to Lucide icons in PricingCard.tsx.

export type PlanFeature = {
  text: string;
  available: boolean;
  highlight?: boolean;
};

export type BuilderFeature = {
  text: string;
  style?: "normal" | "limited" | "unavailable";
};

export type ProductConfig = {
  icon: "monitor" | "globe" | "zap" | "server" | "mail" | "inbox" | "send" | "layers" | "layout";
  description: string;
  showOnSite: boolean;
  recommended?: boolean;
  badge?: string;
  features: PlanFeature[];
  fallbackMonthlyNGN?: string; // shown when WHMCS API is unreachable
};

export type BuilderPlanConfig = {
  description: string;
  showOnSite: boolean;
  recommended?: boolean;
  badge?: string;
  features: BuilderFeature[];
};

// ── Unified product config keyed by exact WHMCS product name ──────────────────
export const PRODUCT_CONFIG: Record<string, ProductConfig> = {

  // ── Web Hosting (gid 17) ────────────────────────────────────────────────────
  "Exo-Starter": {
    icon: "monitor",
    description: "Everything you need to get your first website online — fast, reliable, and hassle-free.",
    showOnSite: true,
    fallbackMonthlyNGN: "3500.00",
    features: [
      { text: "1 Website", available: true },
      { text: "Free SSL Certificate", available: true, highlight: true },
      { text: "PHP & MySQL Support", available: true },
      { text: "Email Hosting Included", available: true },
      { text: "CyberPanel Control Panel", available: true },
      { text: "Secure FTP Access", available: true },
      { text: "Automatic SSL Protection", available: true },
      { text: "ExoHost Customer Support", available: true },
      { text: "Multiple Websites", available: false },
      { text: "One-Click App Installer", available: false },
    ],
  },
  "Exo-Standard": {
    icon: "globe",
    description: "Host multiple websites with expanded storage, business email, and responsive local support.",
    showOnSite: true,
    recommended: true,
    badge: "Most Popular",
    fallbackMonthlyNGN: "7000.00",
    features: [
      { text: "5 Websites", available: true, highlight: true },
      { text: "5 GB NVMe SSD Storage", available: true, highlight: true },
      { text: "80 GB Monthly Bandwidth", available: true },
      { text: "50 Business Email Accounts", available: true, highlight: true },
      { text: "20 MySQL Databases", available: true },
      { text: "Free SSL Certificates", available: true },
      { text: "One-Click App Installer", available: true, highlight: true },
      { text: "CyberPanel Control Panel", available: true },
      { text: "DNS Management", available: true },
      { text: "Responsive Local Support", available: true },
    ],
  },
  "Exo-Business": {
    icon: "zap",
    description: "Business-grade hosting with the resources and reliability your operations demand.",
    showOnSite: true,
    fallbackMonthlyNGN: "12000.00",
    features: [
      { text: "Multiple Websites", available: true, highlight: true },
      { text: "Generous Storage & Bandwidth", available: true, highlight: true },
      { text: "Business Email Hosting", available: true },
      { text: "Free SSL Certificates", available: true },
      { text: "CyberPanel Control Panel", available: true },
      { text: "DNS & FTP Management", available: true },
      { text: "One-Click App Installer", available: true },
      { text: "Secure Hosting Infrastructure", available: true },
      { text: "ExoHost Customer Support", available: true },
    ],
  },
  "Exo-Professional": {
    icon: "server",
    description: "High-capacity hosting for agencies and professional websites that need enterprise-level resources.",
    showOnSite: false,
    fallbackMonthlyNGN: "18000.00",
    features: [
      { text: "Up to 20+ Websites", available: true, highlight: true },
      { text: "High Storage & Bandwidth Allocation", available: true, highlight: true },
      { text: "Professional Email Hosting", available: true },
      { text: "Multiple Domains & Databases", available: true },
      { text: "Free SSL Certificates", available: true },
      { text: "CyberPanel Control Panel", available: true },
      { text: "DNS & FTP Management", available: true },
      { text: "ExoHost Customer Support", available: true },
    ],
  },

  // ── WordPress Hosting (gid 19) ───────────────────────────────────────────────
  "Exo WP Starter": {
    icon: "layout",
    description: "A reliable, secure WordPress-ready environment for launching your first professional website.",
    showOnSite: true,
    fallbackMonthlyNGN: "3500.00",
    features: [
      { text: "1 Website", available: true },
      { text: "WordPress-Ready Environment", available: true, highlight: true },
      { text: "Free SSL Certificate", available: true, highlight: true },
      { text: "PHP & MariaDB Support", available: true },
      { text: "Email Hosting for Your Domain", available: true },
      { text: "FTP Access", available: true },
      { text: "Hosting Control Panel", available: true },
      { text: "Automated Account Provisioning", available: true },
      { text: "ExoHost Customer Support", available: true },
      { text: "Multiple Sites", available: false },
    ],
  },
  "Exo WP Standard": {
    icon: "layers",
    description: "More space, websites, databases and email capacity for growing businesses without server complexity.",
    showOnSite: true,
    recommended: true,
    badge: "Most Popular",
    fallbackMonthlyNGN: "6800.00",
    features: [
      { text: "3 Websites", available: true, highlight: true },
      { text: "15 GB Storage", available: true, highlight: true },
      { text: "100 GB Monthly Bandwidth", available: true },
      { text: "15 Email Accounts", available: true },
      { text: "5 Databases", available: true },
      { text: "5 Backup Copies", available: true },
      { text: "10 Scheduled Cron Jobs", available: true },
      { text: "Free SSL Certificates", available: true, highlight: true },
      { text: "WordPress-Ready Environment", available: true },
      { text: "ExoHost Customer Support", available: true },
    ],
  },
  "Exo WP Business": {
    icon: "globe",
    description: "Built for growing WordPress websites and businesses that need more room to scale.",
    showOnSite: true,
    fallbackMonthlyNGN: "9000.00",
    features: [
      { text: "10 Websites", available: true, highlight: true },
      { text: "30 GB Storage", available: true, highlight: true },
      { text: "256 GB Monthly Bandwidth", available: true },
      { text: "50 Email Accounts", available: true },
      { text: "10 Databases", available: true },
      { text: "7 Backup Copies", available: true },
      { text: "20 Scheduled Cron Jobs", available: true },
      { text: "Free SSL Certificates", available: true },
      { text: "DNS Management", available: true },
      { text: "ExoHost Customer Support", available: true },
    ],
  },
  "Exo WP Professional": {
    icon: "server",
    description: "Greater hosting capacity for customers who need a simple, professionally managed WordPress environment.",
    showOnSite: false,
    fallbackMonthlyNGN: "12000.00",
    features: [
      { text: "20 Websites", available: true, highlight: true },
      { text: "60 GB Storage", available: true, highlight: true },
      { text: "512 GB Monthly Bandwidth", available: true },
      { text: "100 Email Accounts", available: true },
      { text: "20 Databases", available: true },
      { text: "10 Backup Copies", available: true },
      { text: "40 Scheduled Cron Jobs", available: true },
      { text: "Free SSL Certificates", available: true },
      { text: "DNS Management", available: true },
      { text: "ExoHost Customer Support", available: true },
    ],
  },

  // ── Email Hosting (gid 20) ───────────────────────────────────────────────────
  "ExoMail Lite": {
    icon: "mail",
    description: "Professional business email for solo entrepreneurs and freelancers ready to move beyond Gmail.",
    showOnSite: true,
    fallbackMonthlyNGN: "1500.00",
    features: [
      { text: "3 Professional Mailboxes", available: true, highlight: true },
      { text: "5 GB Mailbox Storage", available: true },
      { text: "Custom Domain Email", available: true, highlight: true },
      { text: "Webmail Access", available: true },
      { text: "IMAP & SMTP Access", available: true },
      { text: "Mobile & Desktop Support", available: true },
      { text: "Spam & Malware Protection", available: true },
      { text: "SPF, DKIM & DMARC", available: true },
      { text: "SSL/TLS Encryption", available: true },
      { text: "Automatic Activation", available: true },
    ],
  },
  "ExoMail Starter": {
    icon: "inbox",
    description: "Professional email on your own domain for small businesses, backed by secure ExoHost infrastructure.",
    showOnSite: true,
    recommended: true,
    badge: "Best Value",
    fallbackMonthlyNGN: "3500.00",
    features: [
      { text: "5 Professional Mailboxes", available: true, highlight: true },
      { text: "5 GB Storage Per Mailbox", available: true, highlight: true },
      { text: "35 GB Total Domain Storage", available: true },
      { text: "Custom Domain Email", available: true },
      { text: "Webmail Access", available: true },
      { text: "IMAP & SMTP Access", available: true },
      { text: "Mobile & Desktop Support", available: true },
      { text: "Spam & Malware Protection", available: true },
      { text: "SPF, DKIM & DMARC", available: true },
      { text: "SSL/TLS Encryption", available: true },
    ],
  },
  "ExoMail Professional": {
    icon: "send",
    description: "Expanded email capacity for growing businesses that have outgrown entry-level plans.",
    showOnSite: true,
    fallbackMonthlyNGN: "7000.00",
    features: [
      { text: "15 Professional Mailboxes", available: true, highlight: true },
      { text: "7 GB Storage Per Mailbox", available: true, highlight: true },
      { text: "50 GB Total Domain Storage", available: true },
      { text: "Custom Domain Email", available: true },
      { text: "Webmail Access", available: true },
      { text: "IMAP & SMTP Access", available: true },
      { text: "Mobile & Desktop Support", available: true },
      { text: "Spam & Malware Protection", available: true },
      { text: "SPF, DKIM & DMARC", available: true },
      { text: "SSL/TLS Encryption", available: true },
    ],
  },
  "ExoMail Business": {
    icon: "server",
    description: "A larger professional email environment for established businesses with growing teams.",
    showOnSite: false,
    fallbackMonthlyNGN: "12000.00",
    features: [
      { text: "30 Professional Mailboxes", available: true, highlight: true },
      { text: "70 GB Shared Domain Storage", available: true, highlight: true },
      { text: "Custom Domain Email", available: true },
      { text: "Webmail Access", available: true },
      { text: "IMAP & SMTP Access", available: true },
      { text: "Mobile & Desktop Support", available: true },
      { text: "Spam & Malware Protection", available: true },
      { text: "SPF, DKIM & DMARC", available: true },
      { text: "SSL/TLS Encryption", available: true },
      { text: "Automatic Activation", available: true },
    ],
  },
  "ExoMail Enterprise": {
    icon: "server",
    description: "High-capacity professional email infrastructure for larger organisations with significant communication needs.",
    showOnSite: false,
    fallbackMonthlyNGN: "25000.00",
    features: [
      { text: "75 Professional Mailboxes", available: true, highlight: true },
      { text: "100 GB Shared Domain Storage", available: true, highlight: true },
      { text: "Custom Domain Email", available: true },
      { text: "Webmail Access", available: true },
      { text: "IMAP & SMTP Access", available: true },
      { text: "Mobile & Desktop Support", available: true },
      { text: "Spam & Malware Protection", available: true },
      { text: "SPF, DKIM & DMARC", available: true },
      { text: "SSL/TLS Encryption", available: true },
      { text: "Automatic Activation", available: true },
    ],
  },
};

// ── Website Builder (not yet in WHMCS — shows fallback until products are created) ──
export type BuilderPlanConfigType = {
  description: string;
  showOnSite: boolean;
  recommended?: boolean;
  badge?: string;
  features: BuilderFeature[];
};

export const WEBSITE_BUILDER_PLAN_CONFIG: Record<string, BuilderPlanConfigType> = {
  "Starter": {
    description: "Affordable and easy site builder for beginners.",
    showOnSite: true,
    features: [
      { text: "1 Website" },
      { text: "5 GB SSD Storage" },
      { text: "10 Email Accounts" },
      { text: "Free .com.ng Domain" },
      { text: "CyberPanel Control Panel" },
      { text: "Daily, Weekly & Monthly Backups" },
      { text: "Unlimited Bandwidth" },
      { text: "Hosting Included" },
      { text: "Free SSL Certificates" },
      { text: "Limited Plugins", style: "limited" },
      { text: "Limited Templates", style: "limited" },
      { text: "SEO Tools" },
      { text: "Ecommerce Tools", style: "unavailable" },
      { text: "7 Day Money-Back Guarantee" },
      { text: "99.9% Uptime Guarantee" },
      { text: "24/7 Customer Support" },
    ],
  },
  "Pro": {
    description: "Advanced features and full e-commerce capability for serious builders.",
    showOnSite: true,
    recommended: true,
    badge: "Best Value",
    features: [
      { text: "2 Websites" },
      { text: "10 GB SSD Storage" },
      { text: "50 Email Accounts" },
      { text: "Free .com.ng Domain" },
      { text: "CyberPanel Control Panel" },
      { text: "Daily, Weekly & Monthly Backups" },
      { text: "Unlimited Bandwidth" },
      { text: "Hosting Included" },
      { text: "Free SSL Certificates" },
      { text: "Unlimited Plugins" },
      { text: "Unlimited Templates" },
      { text: "SEO Tools" },
      { text: "Ecommerce Tools" },
      { text: "7 Day Money-Back Guarantee" },
      { text: "99.9% Uptime Guarantee" },
      { text: "24/7 Customer Support" },
    ],
  },
  "Pro Plus": {
    description: "Premium tools and maximum capacity for professional agencies.",
    showOnSite: true,
    features: [
      { text: "5 Websites" },
      { text: "20 GB SSD Storage" },
      { text: "Unlimited Email Accounts" },
      { text: "Free .com.ng Domain" },
      { text: "CyberPanel Control Panel" },
      { text: "Daily, Weekly & Monthly Backups" },
      { text: "Unlimited Bandwidth" },
      { text: "Hosting Included" },
      { text: "Free SSL Certificates" },
      { text: "Unlimited Plugins" },
      { text: "Unlimited Templates" },
      { text: "SEO Tools" },
      { text: "Ecommerce Tools" },
      { text: "7 Day Money-Back Guarantee" },
      { text: "99.9% Uptime Guarantee" },
      { text: "24/7 Customer Support" },
    ],
  },
};

// Keep for website-builder/pricing.tsx compat
export const BUILDER_PLAN_ORDER = ["Starter", "Pro", "Pro Plus"] as const;

export function getProductConfig(name: string): ProductConfig {
  if (PRODUCT_CONFIG[name]) return PRODUCT_CONFIG[name];
  return {
    showOnSite: true,
    icon: "server" as const,
    description: "Reliable hosting plan with everything you need to get online.",
    features: [],
    recommended: false,
  };
}

// Legacy aliases — kept so HostingPricing and other callers that haven't
// been updated yet don't break. Remove once all usages migrate to PRODUCT_CONFIG.
export type HostingPlanConfig = ProductConfig;
export const HOSTING_PLAN_CONFIG = PRODUCT_CONFIG;
export const HOSTING_PLAN_ORDER = ["Exo-Starter", "Exo-Standard", "Exo-Business", "Exo-Professional"] as const;

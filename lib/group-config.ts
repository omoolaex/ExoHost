// Maps WHMCS product group IDs to marketing-site config.
// productOrder controls display order and must match exact WHMCS product names.
// Add new groups here as new WHMCS product groups are created.

export type GroupConfig = {
  gid: number;
  label: string;
  slug: string;
  showOnSite: boolean;
  sectionTitle: string;
  sectionSubtitle: string;
  productOrder: readonly string[];
};

export const GROUP_CONFIG: Record<number, GroupConfig> = {
  17: {
    gid: 17,
    label: "Web Hosting",
    slug: "/web-hosting",
    showOnSite: true,
    sectionTitle: "Web Hosting Plans",
    sectionSubtitle:
      "Scale your digital presence with infrastructure built for the Nigerian market. Paid in Naira, supported locally.",
    productOrder: ["Exo-Starter", "Exo-Standard", "Exo-Business", "Exo-Professional"],
  },
  19: {
    gid: 19,
    label: "WordPress Hosting",
    slug: "/wordpress-hosting",
    showOnSite: true,
    sectionTitle: "WordPress Hosting Plans",
    sectionSubtitle:
      "WordPress-optimised hosting built for performance, reliability, and ease of use. Local support, paid in Naira.",
    productOrder: ["Exo WP Starter", "Exo WP Standard", "Exo WP Business", "Exo WP Professional"],
  },
  20: {
    gid: 20,
    label: "Email Hosting",
    slug: "/email-hosting",
    showOnSite: true,
    sectionTitle: "Business Email Plans",
    sectionSubtitle:
      "Professional email on your own domain, backed by reliable ExoHost infrastructure. IMAP, SMTP, webmail included.",
    productOrder: ["ExoMail Lite", "ExoMail Starter", "ExoMail Professional", "ExoMail Business", "ExoMail Enterprise"],
  },
};

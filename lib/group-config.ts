import { getProductGroups } from "./whmcs";

// Optional marketing overrides for WHMCS product groups.
// Add an entry ONLY if you want to customise auto-derived values.
// Without an entry, groups appear with sensible auto-generated copy.
export const GROUP_OVERRIDES: Record<number, {
  sectionSubtitle?: string;
  heroHeadline?: string;
  productOrder?: readonly string[];
  showOnSite?: boolean;
}> = {
  17: {
    heroHeadline: "Affordable. Reliable. Simply the Best.",
    sectionSubtitle: "Scale your digital presence with infrastructure built for the Nigerian market. Paid in Naira, supported locally.",
    productOrder: ["Exo-Starter", "Exo-Standard", "Exo-Business", "Exo-Professional"],
  },
  19: {
    heroHeadline: "WordPress Hosting Built for Speed.",
    sectionSubtitle: "WordPress-optimised hosting built for performance, reliability, and ease of use. Local support, paid in Naira.",
    productOrder: ["Exo WP Starter", "Exo WP Standard", "Exo WP Business", "Exo WP Professional"],
  },
  20: {
    heroHeadline: "Professional Email on Your Own Domain.",
    sectionSubtitle: "Professional email on your own domain, backed by reliable ExoHost infrastructure. IMAP, SMTP, webmail included.",
    productOrder: ["ExoMail Lite", "ExoMail Starter", "ExoMail Professional", "ExoMail Business", "ExoMail Enterprise"],
  },
};

// Full group shape used across the app
export type GroupConfig = {
  gid: number;
  label: string;
  slug: string;
  showOnSite: boolean;
  sectionTitle: string;
  sectionSubtitle: string;
  heroHeadline: string;
  productOrder: readonly string[];
};

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function buildGroup(whmcsGroup: { id: number; name: string }): GroupConfig {
  const o = GROUP_OVERRIDES[whmcsGroup.id] ?? {};
  return {
    gid: whmcsGroup.id,
    label: whmcsGroup.name,
    slug: slugify(whmcsGroup.name),
    showOnSite: o.showOnSite ?? true,
    sectionTitle: `${whmcsGroup.name} Plans`,
    sectionSubtitle: o.sectionSubtitle ?? `Reliable ${whmcsGroup.name.toLowerCase()}, paid in Naira with 24/7 local support.`,
    heroHeadline: o.heroHeadline ?? `${whmcsGroup.name} for Nigerian Businesses.`,
    productOrder: o.productOrder ?? [],
  };
}

// Static fallback — used when WHMCS API is unreachable
const STATIC_GROUPS: GroupConfig[] = [
  {
    gid: 17, label: "Web Hosting", slug: "web-hosting", showOnSite: true,
    sectionTitle: "Web Hosting Plans",
    heroHeadline: "Affordable. Reliable. Simply the Best.",
    sectionSubtitle: "Scale your digital presence with infrastructure built for the Nigerian market. Paid in Naira, supported locally.",
    productOrder: ["Exo-Starter", "Exo-Standard", "Exo-Business", "Exo-Professional"],
  },
  {
    gid: 19, label: "WordPress Hosting", slug: "wordpress-hosting", showOnSite: true,
    sectionTitle: "WordPress Hosting Plans",
    heroHeadline: "WordPress Hosting Built for Speed.",
    sectionSubtitle: "WordPress-optimised hosting built for performance, reliability, and ease of use. Local support, paid in Naira.",
    productOrder: ["Exo WP Starter", "Exo WP Standard", "Exo WP Business", "Exo WP Professional"],
  },
  {
    gid: 20, label: "Email Hosting", slug: "email-hosting", showOnSite: true,
    sectionTitle: "Business Email Plans",
    heroHeadline: "Professional Email on Your Own Domain.",
    sectionSubtitle: "Professional email on your own domain, backed by reliable ExoHost infrastructure. IMAP, SMTP, webmail included.",
    productOrder: ["ExoMail Lite", "ExoMail Starter", "ExoMail Professional", "ExoMail Business", "ExoMail Enterprise"],
  },
];

export async function getActiveGroups(): Promise<GroupConfig[]> {
  try {
    const response = await getProductGroups();
    if (response?.result === "success" && response.groups?.group?.length > 0) {
      return response.groups.group
        .filter((g) => g.hidden !== "1")
        .map(buildGroup)
        .filter((g) => g.showOnSite);
    }
  } catch {
    // fall through to static fallback
  }
  return STATIC_GROUPS.filter((g) => g.showOnSite);
}

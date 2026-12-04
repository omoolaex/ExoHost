import type { MetadataRoute } from "next";
import { getActiveGroups } from "@/lib/group-config";

export const revalidate = 3600;

const BASE = "https://exohost.com.ng";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const groups = await getActiveGroups();

  const hostingPages: MetadataRoute.Sitemap = groups.map((g) => ({
    url: `${BASE}/hosting/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/domain-registration`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/website-builder`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/whois-lookup`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    ...hostingPages,
  ];
}

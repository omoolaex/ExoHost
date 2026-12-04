import type { Metadata } from "next";
import CallToAction from "@/components/homepage/CallToAction";
import WebHostingHero from "@/components/webhosting/hero";
import HostingPricing from "@/components/webhosting/HostingPricing";

export const metadata: Metadata = {
  title: "Web Hosting Plans in Nigeria",
  description: "Affordable web hosting plans built for Nigerian businesses. SSD storage, free SSL, free .com.ng domain, and 24/7 local support. Starting from ₦3,500/mo.",
  keywords: ["Web Hosting Nigeria", "Cheap Web Hosting", "Nigerian Hosting Plans", "SSD Hosting", "cPanel Hosting Nigeria"],
  openGraph: {
    title: "Web Hosting Plans in Nigeria | ExoHost",
    description: "Affordable web hosting plans built for Nigerian businesses. SSD storage, free SSL, free .com.ng domain, and 24/7 local support.",
    url: "https://exohost.com.ng/web-hosting",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://exohost.com.ng" },
    { "@type": "ListItem", "position": 2, "name": "Web Hosting", "item": "https://exohost.com.ng/web-hosting" }
  ]
};

export default function WebHostingPage () {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <WebHostingHero />
            <HostingPricing />
            <CallToAction />
        </>
    )
}
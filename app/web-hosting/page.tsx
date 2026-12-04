import type { Metadata } from "next";
import CallToAction from "@/components/homepage/CallToAction";
import WebHostingHero from "@/components/webhosting/hero";
import HostingPricing from "@/components/webhosting/HostingPricing";

export const metadata: Metadata = {
  title: "Web Hosting Plans in Nigeria",
  description: "Affordable web hosting plans built for Nigerian businesses. SSD storage, free SSL, free .com.ng domain, and 24/7 local support. Starting from ₦2,500/mo.",
  keywords: ["Web Hosting Nigeria", "Cheap Web Hosting", "Nigerian Hosting Plans", "SSD Hosting", "cPanel Hosting Nigeria"],
  openGraph: {
    title: "Web Hosting Plans in Nigeria | ExoHost",
    description: "Affordable web hosting plans built for Nigerian businesses. SSD storage, free SSL, free .com.ng domain, and 24/7 local support.",
    url: "https://exohost.com.ng/web-hosting",
  },
};

export default function WebHostingPage () {
    return (
        <>
            <WebHostingHero />
            <HostingPricing />
            <CallToAction />
        </>
    )
}
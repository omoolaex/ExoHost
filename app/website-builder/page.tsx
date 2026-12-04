import type { Metadata } from "next";
import { Suspense } from "react";
import CallToAction from "@/components/homepage/CallToAction";
import SiteBuilderFeatures from "@/components/website-builder/features";
import WebsiteBuilderHero from "@/components/website-builder/hero";
import WebsiteBuilderPricing from "@/components/website-builder/pricing";
import SiteSecuritySection from "@/components/website-builder/security";
import StepsToGetStarted from "@/components/website-builder/steps";
import WhyChooseExoHost from "@/components/website-builder/WhyChooseExoHost";

export const metadata: Metadata = {
  title: "Website Builder",
  description: "Build a professional website in minutes with ExoHost's drag-and-drop site builder. Includes hosting, free .com.ng domain, SSL, and SEO tools. No coding required.",
  keywords: ["Website Builder Nigeria", "Drag and Drop Website Builder", "Create Website Nigeria", "Free Domain Website Builder"],
  alternates: {
    canonical: "https://exohost.com.ng/website-builder",
  },
  openGraph: {
    title: "Website Builder | ExoHost",
    description: "Build a professional website in minutes. Includes hosting, free domain, SSL, and SEO tools.",
    url: "https://exohost.com.ng/website-builder",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://exohost.com.ng" },
    { "@type": "ListItem", "position": 2, "name": "Website Builder", "item": "https://exohost.com.ng/website-builder" }
  ]
};

export default function WebsiteBuilderPage () {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <WebsiteBuilderHero />
            <Suspense fallback={<div className="py-16" />}>
              <WebsiteBuilderPricing />
            </Suspense>
            <WhyChooseExoHost />
            <StepsToGetStarted />
            <SiteBuilderFeatures />
            <SiteSecuritySection />
            <CallToAction />
        </>
    )
}
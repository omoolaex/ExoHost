import type { Metadata } from "next";
import DomainRegistration from "@/components/domain-registration/DomainRegistration";
import ExoHostDomainSections from "@/components/domain-registration/DomainSections";
import DomainTips from "@/components/domain-registration/DomainTips";
import DomainVariety from "@/components/domain-registration/DomainVariety";
import PricingTable from "@/components/domain-registration/PricingTable";
import CallToAction from "@/components/homepage/CallToAction";

export const metadata: Metadata = {
  title: "Domain Registration",
  description: "Register .com.ng, .ng, .com, and other domain extensions at competitive prices. Free domain with hosting plans. Fast DNS, WHOIS privacy included.",
  keywords: ["Domain Registration Nigeria", "Register .com.ng", "Buy Domain Nigeria", "Cheap Domain Names", ".ng Domain"],
  alternates: {
    canonical: "https://exohost.com.ng/domain-registration",
  },
  openGraph: {
    title: "Domain Registration | ExoHost",
    description: "Register .com.ng, .ng, .com and other domain extensions at competitive prices. Free domain with hosting plans.",
    url: "https://exohost.com.ng/domain-registration",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://exohost.com.ng" },
    { "@type": "ListItem", "position": 2, "name": "Domain Registration", "item": "https://exohost.com.ng/domain-registration" }
  ]
};

export default function DomainRegistrationPage () {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <DomainRegistration />
            <DomainVariety />
            <DomainTips />
            <CallToAction />
            <ExoHostDomainSections />
            <PricingTable />
        </>
    );
}
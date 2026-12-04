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
  openGraph: {
    title: "Domain Registration | ExoHost",
    description: "Register .com.ng, .ng, .com and other domain extensions at competitive prices. Free domain with hosting plans.",
    url: "https://exohost.com.ng/domain-registration",
  },
};

export default function DomainRegistrationPage () {
    return (
        <>
            <DomainRegistration />
            <DomainVariety />
            <DomainTips />
            <CallToAction />
            <ExoHostDomainSections />
            <PricingTable />
        </>
    );
}
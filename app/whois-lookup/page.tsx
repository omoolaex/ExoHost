import type { Metadata } from "next";
import CallToAction from "@/components/homepage/CallToAction";
import WhoisLookupHero from "@/components/whois-lookup/domainchecker";
import HostingPlans from "@/components/whois-lookup/HostingPlans";
import WhyWhois from "@/components/whois-lookup/WhyWhois";

export const metadata: Metadata = {
  title: "WHOIS Lookup",
  description: "Free WHOIS lookup tool for Nigerian and international domains. Find registrant details, expiry dates, and nameserver info for any domain name.",
  keywords: ["WHOIS Lookup", "Domain WHOIS Nigeria", "Check Domain Owner", "Domain Registrant Info"],
  alternates: {
    canonical: "https://exohost.com.ng/whois-lookup",
  },
  openGraph: {
    title: "WHOIS Lookup | ExoHost",
    description: "Free WHOIS lookup for Nigerian and international domains.",
    url: "https://exohost.com.ng/whois-lookup",
  },
};

export default function WhoisLookupPage () {
    return (
        <>
            <WhoisLookupHero />
            <WhyWhois />
            <HostingPlans />
            <CallToAction />
        </>
    )
}
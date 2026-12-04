import type { Metadata } from "next";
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
  openGraph: {
    title: "Website Builder | ExoHost",
    description: "Build a professional website in minutes. Includes hosting, free domain, SSL, and SEO tools.",
    url: "https://exohost.com.ng/website-builder",
  },
};

export default function WebsiteBuilderPage () {
    return (
        <>
            <WebsiteBuilderHero />
            <WebsiteBuilderPricing />
            <WhyChooseExoHost />
            <StepsToGetStarted />
            <SiteBuilderFeatures />
            <SiteSecuritySection />
            <CallToAction />
        </>
    )
}
import { Metadata } from "next";
import { Suspense } from "react";
import Accreditations from "@/components/homepage/Accreditations";
import AllInOne from "@/components/homepage/AllInOne";
import CallToAction from "@/components/homepage/CallToAction";
import FAQ from "@/components/homepage/FAQ";
import Hero from "@/components/homepage/hero";
import Migration from "@/components/homepage/Migration";
import Pricing from "@/components/homepage/Pricing";
import Security from "@/components/homepage/Security";
import WhyChoose from "@/components/homepage/whychooseus";

export const metadata: Metadata = {
  title: "Affordable Domains & Reliable Web Hosting",
  description:
    "ExoHost offers high-performance SSD web hosting, one-click WordPress installs, and affordable domain registration. Build your digital foundation on solid ground.",
  alternates: {
    canonical: "https://exohost.com.ng",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How can I get a free .com.ng domain with ExoHost?",
      acceptedAnswer: { "@type": "Answer", text: "You get a free .com.ng domain when you purchase a hosting plan for at least 1 year and choose domain registration during checkout." },
    },
    {
      "@type": "Question",
      name: "Do you offer a money-back guarantee?",
      acceptedAnswer: { "@type": "Answer", text: "Yes, we offer a 7-day money-back guarantee on hosting packages." },
    },
    {
      "@type": "Question",
      name: "Where are your servers located?",
      acceptedAnswer: { "@type": "Answer", text: "Our servers are hosted in world-class Tier-3 datacenters across Africa and Europe." },
    },
    {
      "@type": "Question",
      name: "What payment methods do you accept?",
      acceptedAnswer: { "@type": "Answer", text: "We accept payments via Paystack, Monnify, bank transfer, and major cards (Visa, Mastercard, Verve)." },
    },
    {
      "@type": "Question",
      name: "Can I upgrade or downgrade my plan anytime?",
      acceptedAnswer: { "@type": "Answer", text: "Yes, you can switch plans anytime to better suit your project's needs." },
    },
    {
      "@type": "Question",
      name: "What security measures are included?",
      acceptedAnswer: { "@type": "Answer", text: "All plans include SSL, DDoS protection, malware scanning, and daily automated backups." },
    },
    {
      "@type": "Question",
      name: "How do I migrate my website to ExoHost?",
      acceptedAnswer: { "@type": "Answer", text: "Our team offers free migration support. We'll move your files, emails, and databases securely without downtime." },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <Suspense fallback={<div className="bg-[var(--color-surface)] py-24" />}>
        <Pricing gid={17} />
      </Suspense>
      <WhyChoose />
      <CallToAction
        title="Build Your Online Presence Today"
        subtitle="Start with reliable hosting built for Nigerian businesses — no hidden fees, local support, paid in Naira."
        ctaText="Explore Hosting Plans"
        ctaHref="#pricing"
      />
      <AllInOne />
      <Security />
      <Migration />
      <CallToAction
        title="Switch Hosts? We'll Do It For Free."
        subtitle="Our team handles your full migration — files, emails, and databases — with zero downtime guaranteed."
        ctaText="Request Free Migration"
        ctaHref="https://clients.exohost.com.ng/submitticket.php"
      />
      <FAQ />
      <Accreditations />
    </>
  );
}

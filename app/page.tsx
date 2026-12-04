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
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How can I get a free .com.ng domain with ExoHost?",
      "acceptedAnswer": { "@type": "Answer", "text": "You get a free .com.ng domain when you purchase a hosting plan for at least 1 year and choose domain registration during checkout." }
    },
    {
      "@type": "Question",
      "name": "Do you offer a money-back guarantee?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, we offer a 7-day money-back guarantee on hosting packages." }
    },
    {
      "@type": "Question",
      "name": "Where are your servers located?",
      "acceptedAnswer": { "@type": "Answer", "text": "Our servers are hosted in world-class Tier-3 datacenters across Africa and Europe." }
    },
    {
      "@type": "Question",
      "name": "What payment methods do you accept?",
      "acceptedAnswer": { "@type": "Answer", "text": "We accept payments via Paystack, Monnify, bank transfer, and major cards (Visa, Mastercard, Verve)." }
    },
    {
      "@type": "Question",
      "name": "Can I upgrade or downgrade my plan anytime?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can switch plans anytime to better suit your project's needs." }
    },
    {
      "@type": "Question",
      "name": "What security measures are included?",
      "acceptedAnswer": { "@type": "Answer", "text": "All plans include SSL, DDoS protection, malware scanning, and daily automated backups." }
    },
    {
      "@type": "Question",
      "name": "Do you limit bandwidth?",
      "acceptedAnswer": { "@type": "Answer", "text": "All plans include unmetered bandwidth; fair-usage applies for excessive traffic above 500GB monthly." }
    },
    {
      "@type": "Question",
      "name": "How do I migrate my website to ExoHost?",
      "acceptedAnswer": { "@type": "Answer", "text": "Our team offers free migration support. We'll move your files, emails, and databases securely without downtime." }
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <Suspense fallback={<div className="bg-slate-50 py-24" />}>
        <Pricing />
      </Suspense>
      <WhyChoose />
      {/* Primary CTA: Generic funnel entry */}
      <CallToAction /> 
      <AllInOne />
      <Security />
      <Migration />
      {/* Secondary CTA: Migration specific */}
      <CallToAction /> 
      <FAQ />
      <Accreditations />
    </>
  );
}
import { Suspense } from "react";
import type { Metadata } from "next";
import Pricing from "@/components/homepage/Pricing";
import CallToAction from "@/components/homepage/CallToAction";

export const metadata: Metadata = {
  title: "Business Email Hosting Nigeria | ExoHost",
  description:
    "Professional business email on your own domain. IMAP, SMTP, webmail, spam protection, SPF/DKIM/DMARC. Starting from ₦1,500/mo.",
  keywords: [
    "Business Email Nigeria",
    "Email Hosting Nigeria",
    "Professional Email Nigeria",
    "Custom Domain Email Nigeria",
  ],
  openGraph: {
    title: "Business Email Hosting Nigeria | ExoHost",
    description: "Professional business email on your own domain. Local support, paid in Naira.",
    url: "https://exohost.com.ng/email-hosting",
  },
};

export default function EmailHostingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[var(--color-primary)] to-slate-50 py-20 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Email Hosting
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Professional Email<br />
            <span className="text-[var(--color-accent)]">On Your Own Domain</span>
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Move beyond personal Gmail. Get professional business email with custom domain,
            IMAP/SMTP, webmail, and enterprise-grade spam protection — paid in Naira.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium">
            {["IMAP & SMTP Access", "Spam & Malware Protection", "SPF / DKIM / DMARC", "Webmail Access"].map((f) => (
              <span key={f} className="flex items-center gap-2">
                <span className="text-[var(--color-accent)]">✓</span> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing — gid 20 = Email Hosting */}
      <Suspense fallback={<div className="text-center py-24 text-gray-400">Loading plans…</div>}>
        <Pricing gid={20} />
      </Suspense>

      <CallToAction />
    </>
  );
}

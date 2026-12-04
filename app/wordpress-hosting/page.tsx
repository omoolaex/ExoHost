import { Suspense } from "react";
import type { Metadata } from "next";
import Pricing from "@/components/homepage/Pricing";
import CallToAction from "@/components/homepage/CallToAction";

export const metadata: Metadata = {
  title: "WordPress Hosting Nigeria | ExoHost",
  description:
    "Managed WordPress hosting plans built for Nigerian businesses. HestiaCP-powered, free SSL, automatic provisioning. Starting from ₦3,500/mo.",
  keywords: [
    "WordPress Hosting Nigeria",
    "Managed WordPress Nigeria",
    "WordPress Hosting Naira",
    "Best WordPress Hosting Nigeria",
  ],
  openGraph: {
    title: "WordPress Hosting Nigeria | ExoHost",
    description: "WordPress-optimised hosting built for Nigerian businesses. Paid in Naira.",
    url: "https://exohost.com.ng/wordpress-hosting",
  },
};

export default function WordPressHostingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[var(--color-primary)] to-slate-50 py-20 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            WordPress Hosting
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            WordPress Hosting<br />
            <span className="text-[var(--color-accent)]">Built for Nigeria</span>
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Fast, secure WordPress hosting on HestiaCP infrastructure. Free SSL, automatic
            provisioning, and local support — paid in Naira.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium">
            {["Free SSL Certificate", "Automatic Provisioning", "IMAP Email Included", "Local Support"].map((f) => (
              <span key={f} className="flex items-center gap-2">
                <span className="text-[var(--color-accent)]">✓</span> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing — gid 19 = WordPress Hosting */}
      <Suspense fallback={<div className="text-center py-24 text-gray-400">Loading plans…</div>}>
        <Pricing gid={19} />
      </Suspense>

      <CallToAction />
    </>
  );
}

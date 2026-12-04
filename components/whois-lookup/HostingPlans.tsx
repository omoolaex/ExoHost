import { Suspense } from "react";
import Pricing from "../homepage/Pricing";

export default function HostingPlans() {
  return (
    <section className="container mx-auto px-6 py-16" id="pricing">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          Found a domain? Don&apos;t forget about hosting.
        </h2>
      </div>
      <Suspense fallback={<div className="text-center py-12 text-gray-400">Loading plans…</div>}>
        <Pricing gid={17} />
      </Suspense>
    </section>
  );
}

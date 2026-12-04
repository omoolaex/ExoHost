"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const points = [
  "24/7 local support that understands your business — real humans, not just tickets.",
  "Fast websites powered by OpenLiteSpeed servers and NVMe SSD storage.",
  "99.9% uptime backed by Tier-3 datacenters across Africa and Europe.",
  "More value from day one — free domain, free SSL, automated backups, and advanced security bundled in.",
];

export default function WhyChooseExoHost() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

        <div className="md:w-1/2">
          <Image
            src="/images/dashboard.webp"
            alt="ExoHost client area dashboard"
            width={600}
            height={400}
            className="w-full h-auto rounded-xl"
            loading="lazy"
          />
        </div>

        <div className="md:w-1/2 flex flex-col justify-center md:pl-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
            Why Choose ExoHost?
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Hosting That Works as Hard as You Do
          </h2>
          <ul className="space-y-4">
            {points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

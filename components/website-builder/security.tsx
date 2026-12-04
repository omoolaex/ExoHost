"use client";

import Image from "next/image";
import { ShieldCheck, Bug, Lock, Database, Mail } from "lucide-react";

const features = [
  { icon: ShieldCheck, text: <><strong>Robust DDoS protection</strong> to enhance site stability and keep you online.</> },
  { icon: Bug, text: <>Stay ahead of threats with <strong>proactive malware scanning</strong>.</> },
  { icon: Lock, text: <>Build visitor trust with <strong>free SSL encryption</strong> on every plan.</> },
  { icon: Database, text: <>Never lose your work with <strong>automated daily backups</strong> kept off-site.</> },
  { icon: Mail, text: <>Get a business email with <strong>outgoing spam protection</strong> included.</> },
];

export default function SiteSecuritySection() {
  return (
    <section className="w-full bg-[var(--color-surface)] py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div>
          <Image
            src="/images/exohost-security.webp"
            alt="ExoHost security features"
            width={600}
            height={400}
            className="w-full h-auto rounded-xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
            Robust Security Measures
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            For Your Peace of Mind
          </h2>
          <ul className="space-y-4 text-gray-700">
            {features.map(({ icon: Icon, text }, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <Icon className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

"use client";

import React from "react";
import { ShieldCheck, Bug, Lock, Database } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: ShieldCheck,
    text: (
      <>Keep your website stable with <strong>advanced DDoS protection</strong> that absorbs and blocks attacks before they reach you.</>
    ),
  },
  {
    icon: Bug,
    text: (
      <>Stay ahead of threats with <strong>proactive malware scanning</strong> that catches issues before your visitors do.</>
    ),
  },
  {
    icon: Lock,
    text: (
      <>Build customer trust with <strong>free SSL encryption</strong> on every plan — HTTPS from day one.</>
    ),
  },
  {
    icon: Database,
    text: (
      <>Never lose your work with <strong>automated daily backups</strong> kept securely off-site.</>
    ),
  },
];

const Security: React.FC = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="/images/exohost-security.webp"
            alt="ExoHost security features"
            width={500}
            height={350}
            className="w-full h-auto rounded-xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)] mb-2">
            Rock-Solid Protection
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            Security Built Into Every Plan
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
};

export default Security;

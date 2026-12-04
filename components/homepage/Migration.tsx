"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FileStack, Globe } from "lucide-react";
import Image from "next/image";

const Migration: React.FC = () => {
  return (
    <section className="w-full bg-[var(--color-surface)] py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 flex flex-col justify-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)] mb-2">
            Free Migration
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            Move Your Site Effortlessly
          </h2>
          <ul className="space-y-4 text-gray-700 mb-8">
            <li className="flex items-start gap-3">
              <ArrowRight className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                <strong>Switch with zero stress</strong> — our migration team handles everything from start to finish.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <FileStack className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                We securely move <strong>all your files, emails, and databases</strong> so you don&apos;t have to lift a finger.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Globe className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                <strong>Zero downtime guaranteed</strong> — your site stays live while we migrate it behind the scenes.
              </span>
            </li>
          </ul>
          <Link
            href="https://clients.exohost.com.ng/submitticket.php"
            className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition w-fit"
          >
            Request Free Migration
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="order-1 md:order-2">
          <Image
            src="/images/exohost-migration.webp"
            alt="ExoHost website migration service"
            width={500}
            height={350}
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Migration;

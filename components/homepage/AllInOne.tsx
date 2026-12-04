"use client";

import React from "react";
import { Globe, Mail, Zap, LayoutGrid } from "lucide-react";
import Image from "next/image";

const AllInOne: React.FC = () => {
  return (
    <section className="w-full bg-[var(--color-surface)] py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 flex flex-col justify-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)] mb-2">
            Everything You Need to Succeed Online
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            ExoHost All-in-One Solutions
          </h2>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-3">
              <Globe className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                <strong>Register & manage domains</strong> seamlessly, starting with a free{" "}
                <strong>.com.ng</strong> for your first year.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                Build trust with <strong>professional business email</strong> on your own domain — IMAP, SMTP, and webmail included.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                <strong>Fast NVMe SSD hosting</strong> powered by OpenLiteSpeed servers — your site loads in milliseconds.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <LayoutGrid className="h-5 w-5 text-[var(--color-primary)] mt-1 flex-shrink-0" />
              <span>
                Launch with our <strong>no-code Website Builder</strong> — design, drag, and publish in minutes, no technical skills needed.
              </span>
            </li>
          </ul>
        </div>

        <div className="order-1 md:order-2">
          <Image
            src="/images/all-in-one-exohost.webp"
            alt="ExoHost all-in-one hosting solutions"
            width={500}
            height={350}
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default AllInOne;

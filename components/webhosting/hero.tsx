"use client";

import Image from "next/image";

export default function WebHostingHero() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left Text Content */}
          <div className="lg:w-5/12 flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest font-semibold text-[var(--color-primary)] mb-2">
              Web Hosting in Nigeria
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">
              Affordable. Reliable.<br />Simply the Best.
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Get more with every annual plan — free domain, free SSL, and local support included.
            </p>

            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
              <li>Free .com.ng Domain*</li>
              <li>Free Website Migration</li>
              <li>24/7 Local Support</li>
            </ul>

            <div className="text-3xl font-bold mb-6 text-gray-900">
              <sup className="text-sm font-normal text-gray-500">from ₦</sup>3,500
              <sub className="text-base font-normal text-gray-500">/mo</sub>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <a
                href="#pricing"
                className="bg-[var(--color-primary)] hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                See Hosting Plans
              </a>
            </div>

            <div className="flex items-center gap-2">
              <Image
                src="/images/trustpilot.svg"
                alt="TrustPilot"
                width={75}
                height={19}
                priority
              />
              <span className="text-gray-600 text-sm">
                TrustScore <span className="font-semibold">4.9 | 548</span> reviews
              </span>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:w-7/12">
            <Image
              src="/images/exohost-web-hosting-header.webp"
              alt="ExoHost Web Hosting"
              width={700}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}

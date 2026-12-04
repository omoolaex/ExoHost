"use client";

import Image from "next/image";

export default function WebsiteBuilderHero() {
  return (
    <section className="w-full bg-[var(--color-surface)] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left Content */}
          <div className="lg:w-5/12 flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest font-semibold text-[var(--color-primary)] mb-2">
              Website Builder Nigeria
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">
              Create a Professional Website in Minutes
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Build, Launch, and Thrive Online
            </p>

            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
              <li>Free .com.ng Domain</li>
              <li>Drag and Drop Editor</li>
              <li>24/7 Local Support</li>
            </ul>

            <div className="flex items-center gap-4 mb-6">
              <a
                href="#pricing"
                className="bg-[var(--color-primary)] hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                View Site Builder Plans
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

          {/* Right Image */}
          <div className="lg:w-7/12">
            <Image
              src="/images/exohost-sitebuilder-hero.webp"
              alt="ExoHost Site Builder"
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

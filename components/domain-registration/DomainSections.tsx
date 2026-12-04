"use client";

import Image from "next/image";

export default function ExoHostDomainSections() {
  return (
    <div className="space-y-0">

      {/* Section 1: Free With Every Domain */}
      <section className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <Image
                src="/images/domain-features.webp"
                alt="ExoHost domain features"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
            <div className="md:w-1/2 flex flex-col justify-start">
              <h2 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">Free With Every Domain</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>DNS Hosting:</strong> Manage your DNS directly from your ExoHost client area without needing hosting.</li>
                <li><strong>Nameserver Management:</strong> Point your domain to any host or use custom nameservers easily.</li>
                <li><strong>Domain Parking:</strong> Secure your domains for future use or resale.</li>
                <li><strong>Domain Privacy:</strong> Protect your personal information with free privacy on selected domains.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Move Your Existing Domain */}
      <section className="w-full bg-[var(--color-surface)] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12">
            <div className="md:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">Move Your Existing Domain</h2>
              <p className="mb-4 text-gray-700">
                Transfer your domain to ExoHost and enjoy hassle-free management. Certain domains get a free renewal when you transfer.
              </p>
              <a
                href="https://clients.exohost.com.ng/cart.php?a=add&domain=transfer"
                className="inline-block bg-[var(--color-primary)] hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition w-fit"
              >
                Transfer Your Domain
              </a>
            </div>
            <div className="md:w-1/2">
              <Image
                src="/images/exohost-migration.webp"
                alt="ExoHost domain migration"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Get a Free Domain */}
      <section className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <Image
                src="/images/dashboard.webp"
                alt="ExoHost dashboard"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
            <div className="md:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">Get a Free Domain</h2>
              <p className="mb-4 text-gray-700">
                Receive a free .com.ng domain with any of our hosting packages. Domains renew at normal rates after the first year.
              </p>
              <a
                href="/hosting/web-hosting"
                className="inline-block bg-[var(--color-primary)] hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition w-fit"
              >
                See Hosting Packages
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

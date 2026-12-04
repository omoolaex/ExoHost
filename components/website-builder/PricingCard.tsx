"use client";

import { trackCheckout } from "@/lib/analytics";
import type { BuilderFeature } from "@/lib/product-config";

type Props = {
  name: string;
  description: string;
  price: string;
  pid: number;
  badge?: string;
  recommended?: boolean;
  features: BuilderFeature[];
};

export default function BuilderPricingCard({
  name,
  description,
  price,
  pid,
  badge,
  recommended = false,
  features,
}: Props) {
  const href = `https://clients.exohost.com.ng/cart.php?a=add&pid=${pid}`;

  if (recommended) {
    return (
      <div className="relative rounded-2xl shadow-2xl p-8 flex flex-col bg-[var(--color-primary)] text-white border-2 border-[var(--color-primary)] scale-[1.03] z-10">
        {badge && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[var(--color-secondary)] text-white text-xs font-bold px-5 py-1.5 rounded-full whitespace-nowrap shadow">
            {badge}
          </div>
        )}

        <h4 className="text-2xl font-bold text-center mb-2">{name}</h4>
        <p className="text-center text-white/70 mb-4">{description}</p>

        <div className="text-center text-3xl font-bold my-4">
          from ₦{price}
          <span className="text-base font-normal text-white/70">/mo</span>
        </div>

        <a
          href={href}
          onClick={() => trackCheckout(`Website Builder ${name}`, price)}
          className="bg-white text-[var(--color-primary)] hover:bg-[var(--color-secondary)] hover:text-white px-6 py-3 rounded-lg font-bold transition text-center mb-4"
        >
          Get Started — Best Value
        </a>

        <ul className="space-y-2 text-sm flex-1">
          {features.map((f, idx) => (
            <li
              key={idx}
              className={
                f.style === "unavailable"
                  ? "line-through text-white/40"
                  : f.style === "limited"
                  ? "text-white/60"
                  : "text-white/90"
              }
            >
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // ── Standard plan card ──
  return (
    <div className="rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col border border-gray-100 bg-white relative">
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-700 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
          {badge}
        </div>
      )}

      <h4 className="text-2xl font-bold text-center mb-2 text-gray-900">{name}</h4>
      <p className="text-center text-gray-500 mb-4">{description}</p>

      <div className="text-center text-2xl font-bold my-4 text-[var(--color-primary)]">
        from ₦{price}
        <span className="text-base font-normal text-gray-500">/mo</span>
      </div>

      <a
        href={href}
        onClick={() => trackCheckout(`Website Builder ${name}`, price)}
        className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg font-semibold transition text-center mb-4"
      >
        Order Now
      </a>

      <ul className="space-y-2 text-sm text-gray-700 flex-1">
        {features.map((f, idx) => (
          <li
            key={idx}
            className={
              f.style === "unavailable"
                ? "line-through text-gray-400"
                : f.style === "limited"
                ? "text-[var(--color-secondary)]"
                : ""
            }
          >
            {f.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

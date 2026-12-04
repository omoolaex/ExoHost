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
      <div className="relative rounded-lg shadow-2xl p-8 flex flex-col bg-teal-700 text-white border-2 border-teal-500 scale-[1.03] z-10">
        {badge && (
          <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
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
          className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-6 py-3 rounded shadow font-bold transition text-center mb-4"
        >
          GET STARTED — BEST VALUE
        </a>

        <ul className="space-y-2 text-sm flex-1">
          {features.map((f, idx) => (
            <li
              key={idx}
              className={
                f.style === "unavailable"
                  ? "line-through text-white/40"
                  : f.style === "limited"
                  ? "text-yellow-200"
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
    <div className="rounded-lg shadow-lg p-8 flex flex-col border bg-white relative">
      {badge && (
        <div className="absolute top-0 right-0 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
          {badge}
        </div>
      )}

      <h4 className="text-2xl font-bold text-center mb-2">{name}</h4>
      <p className="text-center text-gray-600 mb-4">{description}</p>

      <div className="text-center text-2xl font-bold my-4">
        from ₦{price}
        <span className="text-base font-normal">/mo</span>
      </div>

      <a
        href={href}
        onClick={() => trackCheckout(`Website Builder ${name}`, price)}
        className="bg-teal-600 hover:bg-yellow-400 hover:text-black text-white px-6 py-3 rounded shadow font-medium transition text-center mb-4"
      >
        BUY NOW
      </a>

      <ul className="space-y-2 text-sm text-gray-700 flex-1">
        {features.map((f, idx) => (
          <li
            key={idx}
            className={
              f.style === "unavailable"
                ? "line-through text-gray-400"
                : f.style === "limited"
                ? "text-yellow-600"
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

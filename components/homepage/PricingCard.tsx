"use client";

import { useState } from "react";
import Link from "next/link";
import { Monitor, Globe, Server, Zap, Mail, Inbox, Send, Layers, LayoutGrid, CheckCircle2, XCircle } from "lucide-react";
import { trackCheckout } from "@/lib/analytics";
import type { PlanFeature } from "@/lib/product-config";

const ICON_MAP = { monitor: Monitor, globe: Globe, zap: Zap, server: Server, mail: Mail, inbox: Inbox, send: Send, layers: Layers, layout: LayoutGrid } as const;

type Props = {
  name: string;
  description: string;
  iconKey: keyof typeof ICON_MAP;
  price: string;
  pid: number;
  badge?: string;
  recommended?: boolean;
  features: PlanFeature[];
};

export default function PricingCard({
  name,
  description,
  iconKey,
  price,
  pid,
  badge,
  recommended = false,
  features,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICON_MAP[iconKey] ?? Monitor;
  const link = `https://clients.exohost.com.ng/cart.php?a=add&pid=${pid}`;

  if (recommended) {
    return (
      <div className="relative flex flex-col rounded-2xl border-2 border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-2xl scale-[1.03] z-10 p-8">
        {/* Badge */}
        {badge && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[var(--color-secondary)] text-white text-xs font-bold px-5 py-1.5 rounded-full whitespace-nowrap shadow">
            {badge}
          </span>
        )}

        {/* Icon */}
        <div className="flex justify-center items-center mb-6 text-white/90">
          <Icon className="h-10 w-10" />
        </div>

        <h2 className="text-xl font-bold text-center">{name}</h2>
        <p className="text-center text-white/70 text-sm mt-2 leading-relaxed">{description}</p>

        {/* Price */}
        <div className="my-6 text-center bg-white/10 py-4 rounded-xl">
          <span className="text-white/60 text-xs font-medium uppercase tracking-wider">Starting at</span>
          <div className="flex items-center justify-center gap-1 mt-1">
            <span className="text-3xl font-extrabold text-white">₦{price}</span>
            <span className="text-white/70 text-sm">/mo</span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href={link}
          onClick={() => trackCheckout(name, price)}
          className="bg-white text-[var(--color-primary)] hover:bg-[var(--color-secondary)] hover:text-white rounded-lg py-3 px-4 text-center font-bold text-sm mb-6 transition-colors shadow-lg"
        >
          Order Now — Best Value
        </Link>

        {/* Features */}
        <ul className="space-y-3 text-sm flex-1">
          {features.slice(0, expanded ? features.length : 6).map((f, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 ${
                f.highlight ? "text-white font-semibold" : "text-white/80"
              }`}
            >
              {f.available ? (
                <CheckCircle2 className="h-5 w-5 text-white/90 flex-shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 text-white/30 flex-shrink-0" />
              )}
              <span>{f.text}</span>
            </li>
          ))}
        </ul>

        {features.length > 6 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 text-white/70 hover:text-white font-bold text-xs flex items-center gap-1 justify-center hover:underline"
          >
            {expanded ? "SHOW LESS ▲" : "VIEW ALL FEATURES ▼"}
          </button>
        )}
      </div>
    );
  }

  // ── Standard plan card ──
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col border border-gray-100 relative group">
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-700 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
          {badge}
        </span>
      )}

      <div className="flex justify-center items-center mb-6 text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-300">
        <Icon className="h-10 w-10" />
      </div>

      <h2 className="text-xl font-bold text-center text-gray-900">{name}</h2>
      <p className="text-center text-gray-500 text-sm mt-2 leading-relaxed">{description}</p>

      <div className="my-6 text-center bg-gray-50 py-4 rounded-xl">
        <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Starting at</span>
        <div className="flex items-center justify-center gap-1 mt-1">
          <span className="text-2xl font-extrabold text-[var(--color-primary)]">₦{price}</span>
          <span className="text-gray-500 text-sm">/mo</span>
        </div>
      </div>

      <Link
        href={link}
        onClick={() => trackCheckout(name, price)}
        className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-[var(--color-light)] rounded-lg py-3 px-4 text-center font-bold text-sm mb-6 transition-colors shadow-lg shadow-emerald-900/10"
      >
        Order Now
      </Link>

      <ul className="space-y-3 text-sm flex-1">
        {features.slice(0, expanded ? features.length : 6).map((f, idx) => (
          <li
            key={idx}
            className={`flex items-start gap-3 ${
              f.highlight ? "text-[var(--color-primary)] font-semibold" : "text-gray-600"
            }`}
          >
            {f.available ? (
              <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0" />
            ) : (
              <XCircle className="h-5 w-5 text-gray-300 flex-shrink-0" />
            )}
            <span>{f.text}</span>
          </li>
        ))}
      </ul>

      {features.length > 6 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 text-[var(--color-primary)] font-bold text-xs flex items-center gap-1 justify-center hover:underline"
        >
          {expanded ? "SHOW LESS ▲" : "VIEW ALL FEATURES ▼"}
        </button>
      )}
    </div>
  );
}

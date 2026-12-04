"use client";

import {
  ShoppingCart,
  PenLine,
  Smartphone,
  Search,
  Megaphone,
  Images,
  CreditCard,
  ShoppingBag,
  Coins,
} from "lucide-react";

const features = [
  { icon: ShoppingCart, color: "primary", title: "Ecommerce", desc: "Add an online store, list your products, and start selling effortlessly." },
  { icon: PenLine, color: "secondary", title: "Blogs", desc: "Create and share articles and expert opinions easily with the built-in blog editor." },
  { icon: Smartphone, color: "primary", title: "Mobile-Friendly", desc: "Your site automatically adapts to any screen size — mobile, tablet, and desktop." },
  { icon: Search, color: "secondary", title: "SEO Tools", desc: "Built-in SEO tools and Analytics to track your statistics and improve visibility." },
  { icon: Megaphone, color: "primary", title: "Social Media Integration", desc: "Add social media feeds and share buttons with easy-to-use plugins." },
  { icon: Images, color: "secondary", title: "Media", desc: "Upload your own files or link media from external sources with ease." },
  { icon: CreditCard, color: "primary", title: "Local Payment Gateways", desc: "Accept payments in Naira with Paystack, Monnify, and other local gateways." },
  { icon: ShoppingBag, color: "secondary", title: "No Product Limits", desc: "No caps on how many products you add — list everything you sell, freely." },
  { icon: Coins, color: "primary", title: "No Per-Product Fees", desc: "No hidden fees or additional charges for any of the products you sell." },
];

export default function SiteBuilderFeatures() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
            Site Builder Plans Include
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Everything You Need to Create a Business Website
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {features.map(({ icon: Icon, color, title, desc }, index) => (
            <div
              key={index}
              className="bg-[var(--color-surface)] rounded-xl p-6 hover:shadow-md transition"
            >
              <div className="flex justify-center mb-4">
                <Icon
                  className={`h-10 w-10 ${
                    color === "secondary"
                      ? "text-[var(--color-secondary)]"
                      : "text-[var(--color-primary)]"
                  }`}
                />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

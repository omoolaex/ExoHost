"use client";

import { Lightbulb, CheckCircle2, Search, Tag, MapPin, ShoppingCart } from "lucide-react";

const tips = [
  {
    title: "Keep it Short",
    desc: "Choose a domain name that's brief to make it easy for people to remember and type.",
    icon: Lightbulb,
    color: "primary",
  },
  {
    title: "Keep it Simple",
    desc: "Make sure your domain is easy to spell and doesn't use hyphens or random characters.",
    icon: CheckCircle2,
    color: "primary",
  },
  {
    title: "Check Availability",
    desc: "Before you settle on a name, use the domain search to see if it's available.",
    icon: Search,
    color: "primary",
  },
  {
    title: "Use Your Brand Name",
    desc: "Use your brand name or niche keywords to boost recognition and credibility.",
    icon: Tag,
    color: "secondary",
  },
  {
    title: "Think Locally",
    desc: "If your business is local, use a country-specific extension to attract local customers.",
    icon: MapPin,
    color: "secondary",
  },
  {
    title: "Get it ASAP",
    desc: "Register your domain name as soon as possible, before someone else does.",
    icon: ShoppingCart,
    color: "primary",
  },
];

export default function DomainTips() {
  return (
    <section className="w-full bg-[var(--color-surface)] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            6 Tips to Choosing the Perfect Domain Name
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 flex flex-col items-center hover:shadow-md transition"
              >
                <div className={`mb-4 ${tip.color === "secondary" ? "text-[var(--color-secondary)]" : "text-[var(--color-primary)]"}`}>
                  <Icon className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

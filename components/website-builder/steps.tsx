"use client";

import { LayoutTemplate, Pencil, Rocket } from "lucide-react";

const steps = [
  {
    icon: LayoutTemplate,
    title: "Choose a Template",
    desc: "Pick a template that suits your business. Choose from a range of professionally designed templates.",
  },
  {
    icon: Pencil,
    title: "Edit Your Website",
    desc: "Edit your template, add or remove sections, content and images until you're happy with your website.",
  },
  {
    icon: Rocket,
    title: "Go Live",
    desc: "Once you're happy with everything, publish your website with the click of a button.",
  },
];

export default function StepsToGetStarted() {
  return (
    <section className="w-full bg-[var(--color-surface)] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
            3 Simple Steps
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Easy to Get Started
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {steps.map(({ icon: Icon, title, desc }, index) => (
            <div
              key={index}
              className="bg-white shadow-sm rounded-xl p-8 hover:shadow-md transition"
            >
              <div className="flex justify-center mb-5">
                <Icon className="h-12 w-12 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

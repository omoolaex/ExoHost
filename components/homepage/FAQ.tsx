"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    question: "How can I get a free .com.ng domain with ExoHost?",
    answer:
      "You get a free .com.ng domain when you purchase a hosting plan for at least 1 year and choose domain registration during checkout.",
  },
  {
    question: "Is the free domain available without hosting?",
    answer: "No, the free domain is only available when bundled with an annual hosting plan.",
  },
  {
    question: "How long is the free domain valid?",
    answer:
      "The domain is free for the first year. Standard renewal charges apply from the second year onward.",
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer: "Yes, we offer a 7-day money-back guarantee on all hosting packages.",
  },
  {
    question: "Where are your servers located?",
    answer:
      "Our servers are hosted in world-class Tier-3 datacenters across Africa and Europe, ensuring low latency for Nigerian visitors.",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: "Yes, you can switch plans at any time to match your project's current needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept payments via Paystack, Monnify, bank transfer, and major debit/credit cards (Visa, Mastercard, Verve).",
  },
  {
    question: "How do I migrate my website to ExoHost?",
    answer:
      "Our team offers free migration support. We handle your files, emails, and databases securely with zero downtime.",
  },
  {
    question: "What security measures are included?",
    answer:
      "All plans include free SSL certificates, DDoS protection, proactive malware scanning, and automated daily backups.",
  },
  {
    question: "How often do you perform backups?",
    answer: "We run automated daily backups stored securely off-site. Some plans include weekly backups as well.",
  },
  {
    question: "Do plans have bandwidth limits?",
    answer:
      "Bandwidth allocations vary by plan. The Exo-Standard plan includes 80 GB monthly bandwidth; higher plans include increased allocations. Contact support if your site's traffic needs exceed your plan.",
  },
  {
    question: "What is your refund policy?",
    answer: (
      <>
        We provide a 7-day money-back guarantee on hosting fees under certain conditions. See our{" "}
        <a href="/refund-policy" className="text-[var(--color-primary)] underline">
          refund policy
        </a>{" "}
        for full details.
      </>
    ),
  },
  {
    question: "Where can I read your terms of service?",
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <a href="/tos" className="text-[var(--color-primary)] underline">
            Terms and Conditions
          </a>
        </li>
        <li>
          <a href="/policy" className="text-[var(--color-primary)] underline">
            Privacy Policy
          </a>
        </li>
        <li>
          <a href="/hosting-aup" className="text-[var(--color-primary)] underline">
            Acceptable Use Policy
          </a>
        </li>
      </ul>
    ),
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)]">
            Frequently Asked Questions
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-gray-900">Have a Question?</h2>
          <p className="text-gray-500 mt-2">
            Answers to the most common questions about ExoHost hosting and services.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium text-gray-900 hover:bg-gray-50 transition"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                {faq.question}
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 ml-4 transition-transform ${
                    openIndex === idx ? "rotate-180 text-[var(--color-primary)]" : "text-gray-400"
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-gray-500">
            Still have questions?{" "}
            <a
              href="https://clients.exohost.com.ng/submitticket.php"
              className="text-[var(--color-secondary)] font-medium underline"
            >
              Speak to a support consultant
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

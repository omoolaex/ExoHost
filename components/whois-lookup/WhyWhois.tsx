import React from "react";
import { Search, User, Calendar } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Check Availability",
    description: "Check to see if the domain you want is available before you settle on a name.",
  },
  {
    icon: User,
    title: "Find Out Who Owns It",
    description: "Domain taken? Find out who owns it and see if they're willing to sell.",
  },
  {
    icon: Calendar,
    title: "See When it Expires",
    description: "Can't find the owner's info? See when a domain will expire so you can grab it.",
  },
];

const WhyWhois: React.FC = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Why Do a WHOIS Search?
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 text-center">
          {features.map(({ icon: Icon, title, description }, index) => (
            <div
              key={index}
              className="bg-[var(--color-surface)] rounded-2xl p-8 hover:shadow-md transition"
            >
              <div className="flex justify-center mb-4">
                <Icon className="w-10 h-10 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWhois;

import React from "react";
import Link from "next/link";

type Props = {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
};

const CallToAction: React.FC<Props> = ({
  title = "Ready to Get Started?",
  subtitle = "Join hundreds of Nigerian businesses already growing with ExoHost — reliable hosting, local support, paid in Naira.",
  ctaText = "Start Hosting Today",
  ctaHref = "https://clients.exohost.com.ng/index.php?rp=/store",
}) => {
  return (
    <section className="w-full bg-[var(--color-dark)] py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{title}</h2>
        <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">{subtitle}</p>
        <Link
          href={ctaHref}
          className="inline-block bg-[var(--color-secondary)] text-white font-semibold py-3 px-8 rounded-lg hover:opacity-90 transition text-base"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;

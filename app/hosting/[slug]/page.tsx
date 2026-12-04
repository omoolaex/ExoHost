import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getActiveGroups } from "@/lib/group-config";
import Pricing from "@/components/homepage/Pricing";
import CallToAction from "@/components/homepage/CallToAction";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const groups = await getActiveGroups();
  return groups.map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const groups = await getActiveGroups();
  const group = groups.find((g) => g.slug === slug);
  if (!group) return {};
  return {
    title: `${group.label} Plans Nigeria | ExoHost`,
    description: `Get reliable ${group.label.toLowerCase()} from ExoHost Nigeria. ${group.sectionSubtitle} Paid in Naira with 24/7 local support.`,
    keywords: [
      `${group.label} Nigeria`,
      `${group.label.toLowerCase()} plans Nigeria`,
      `affordable ${group.label.toLowerCase()} Nigeria`,
      `${group.label.toLowerCase()} in Naira`,
      `Nigerian ${group.label.toLowerCase()}`,
      "ExoHost",
    ],
    alternates: {
      canonical: `https://exohost.com.ng/hosting/${slug}`,
    },
    openGraph: {
      title: `${group.label} Plans | ExoHost Nigeria`,
      description: group.sectionSubtitle,
      url: `https://exohost.com.ng/hosting/${slug}`,
      type: "website",
      siteName: "ExoHost",
    },
  };
}

export default async function HostingGroupPage({ params }: Props) {
  const { slug } = await params;
  const groups = await getActiveGroups();
  const group = groups.find((g) => g.slug === slug);
  if (!group) notFound();

  return (
    <>
      <section className="w-full bg-[var(--color-primary)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-3">
            {group.label}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {group.heroHeadline ?? group.sectionTitle}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            {group.sectionSubtitle}
          </p>
          <a
            href="#pricing"
            className="inline-block bg-white text-[var(--color-primary)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-secondary)] hover:text-white transition"
          >
            See Plans & Pricing
          </a>
        </div>
      </section>

      <Suspense fallback={<div className="bg-[var(--color-surface)] py-24" />}>
        <Pricing gid={group.gid} />
      </Suspense>

      <CallToAction
        title={`Start with ${group.label} Today`}
        subtitle="Join hundreds of Nigerian businesses already growing with ExoHost — reliable hosting, local support, paid in Naira."
        ctaText={`Get ${group.label}`}
        ctaHref="https://clients.exohost.com.ng/index.php?rp=/store"
      />
    </>
  );
}

import Link from "next/link";
import { getProducts, formatWhmcsPrice, type WhmcsProduct } from "@/lib/whmcs";
import { PRODUCT_CONFIG } from "@/lib/product-config";
import { GROUP_CONFIG } from "@/lib/group-config";
import PricingCard from "./PricingCard";

type ResolvedPlan = {
  name: string;
  description: string;
  iconKey: "monitor" | "globe" | "zap" | "server" | "mail" | "inbox" | "send" | "layers" | "layout";
  price: string;
  pid: number;
  badge?: string;
  recommended?: boolean;
  features: { text: string; available: boolean; highlight?: boolean }[];
};

function resolvePlans(
  products: WhmcsProduct[],
  apiAvailable: boolean,
  order: readonly string[]
): ResolvedPlan[] {
  return order.flatMap((name) => {
    const config = PRODUCT_CONFIG[name];
    if (!config || !config.showOnSite) return [];

    const product = products.find((p) => p.name === name);
    if (apiAvailable && !product) return [];

    const rawPrice = product?.pricing?.NGN?.monthly;
    const price = formatWhmcsPrice(rawPrice) ?? "—";

    return [
      {
        name,
        price,
        pid: product?.pid ?? 0,
        iconKey: config.icon,
        description: config.description,
        badge: config.badge,
        recommended: config.recommended,
        features: config.features,
      },
    ];
  });
}

function buildProductSchema(plans: ResolvedPlan[], groupLabel: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `ExoHost ${groupLabel} Plans`,
    itemListElement: plans.map((plan, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: `${plan.name} Hosting`,
        description: plan.description,
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price: plan.price.replace(/,/g, ""),
          availability: "https://schema.org/InStock",
          url: `https://clients.exohost.com.ng/cart.php?a=add&pid=${plan.pid}`,
        },
      },
    })),
  };
}

export default async function Pricing({ gid = 17 }: { gid?: number }) {
  const group = GROUP_CONFIG[gid];
  if (!group) return null;

  let products: WhmcsProduct[] = [];
  let apiAvailable = false;

  try {
    const data = await getProducts(gid);
    if (data?.result === "success") {
      products = data.products.product;
      apiAvailable = true;
    }
  } catch {
    // WHMCS unreachable — fall through to fallback
  }

  const plans = resolvePlans(products, apiAvailable, group.productOrder);

  if (plans.length === 0) {
    return <PricingFallback sectionTitle={group.sectionTitle} sectionSubtitle={group.sectionSubtitle} />;
  }

  const schema = buildProductSchema(plans, group.label);

  return (
    <section className="bg-slate-50 py-24" id="pricing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {group.sectionTitle}
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">{group.sectionSubtitle}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-center">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingFallback({
  sectionTitle,
  sectionSubtitle,
}: {
  sectionTitle: string;
  sectionSubtitle: string;
}) {
  return (
    <section className="bg-slate-50 py-24" id="pricing">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{sectionTitle}</h2>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">{sectionSubtitle}</p>
        <Link
          href="https://clients.exohost.com.ng/index.php?rp=/store"
          className="mt-10 inline-block bg-[var(--color-secondary)] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[var(--color-primary)] transition-colors"
        >
          Browse All Plans →
        </Link>
      </div>
    </section>
  );
}

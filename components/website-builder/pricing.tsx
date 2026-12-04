import Link from "next/link";
import { getProducts, formatWhmcsPrice, type WhmcsProduct } from "@/lib/whmcs";
import { WEBSITE_BUILDER_PLAN_CONFIG, BUILDER_PLAN_ORDER } from "@/lib/product-config";
import BuilderPricingCard from "./PricingCard";

type ResolvedBuilderPlan = {
  name: string;
  description: string;
  price: string;
  pid: number;
  badge?: string;
  recommended?: boolean;
  features: { text: string; style?: "normal" | "limited" | "unavailable" }[];
};

function resolvePlans(products: WhmcsProduct[], apiAvailable: boolean): ResolvedBuilderPlan[] {
  return BUILDER_PLAN_ORDER.flatMap((name) => {
    const config = WEBSITE_BUILDER_PLAN_CONFIG[name];

    // showOnSite: false → intentionally hidden from marketing site
    if (!config || !config.showOnSite) return [];

    const product = products.find((p) => p.name === name);

    // WHMCS responded but doesn't have this product → it was retired, omit silently
    if (apiAvailable && !product) return [];

    const rawPrice = product?.pricing?.NGN?.monthly;
    const price = formatWhmcsPrice(rawPrice) ?? "—";

    return [{ name, price, pid: product?.pid ?? 0, ...config }];
  });
}

export default async function WebsiteBuilderPricing() {
  let products: WhmcsProduct[] = [];
  let apiAvailable = false;

  try {
    const data = await getProducts();
    if (data?.result === "success") {
      products = data.products.product;
      apiAvailable = true;
    }
  } catch {
    // WHMCS unreachable — fall through to fallback
  }

  const plans = resolvePlans(products, apiAvailable);

  if (plans.length === 0) {
    return <BuilderPricingFallback />;
  }

  return (
    <section id="pricing" className="w-full bg-[var(--color-surface)] py-16">
      <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
          Website Builder Packages &amp; Pricing
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Site Builder Packages Tailored to Your Needs
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
        {plans.map((plan) => (
          <BuilderPricingCard key={plan.name} {...plan} />
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-4">
        <p className="text-gray-600 text-center md:text-left">
          Billing Options: Monthly, Quarterly, Biennially, Annually. Cancel Anytime.
        </p>
        <Link
          href="https://clients.exohost.com.ng/index.php?rp=/store"
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded shadow transition"
        >
          Compare All Plans
        </Link>
      </div>
      </div>
    </section>
  );
}

function BuilderPricingFallback() {
  return (
    <section id="pricing" className="w-full bg-[var(--color-surface)] py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
        Website Builder Packages &amp; Pricing
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Site Builder Packages Tailored to Your Needs
      </h2>
      <Link
        href="https://clients.exohost.com.ng/index.php?rp=/store"
        className="inline-block bg-[var(--color-primary)] text-white px-8 py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-colors"
      >
        Browse Website Builder Plans →
      </Link>
    </section>
  );
}

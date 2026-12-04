import { Suspense } from "react";
import Pricing from "../homepage/Pricing";

export default function HostingPricing() {
  return (
    <Suspense fallback={<div className="bg-[var(--color-surface)] py-24" />}>
      <Pricing gid={17} />
    </Suspense>
  );
}

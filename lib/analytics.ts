declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushEvent(event: string, data?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

export function trackCheckout(itemName: string, priceStr: string, currency = "NGN") {
  const price = parseFloat(priceStr.replace(/,/g, ""));
  pushEvent("begin_checkout", {
    ecommerce: {
      currency,
      items: [{ item_name: itemName, price, quantity: 1 }],
    },
  });
}

export function trackDomainSearch(query: string) {
  pushEvent("search", { search_term: query, search_type: "domain" });
}

export function trackCTAClick(ctaLabel: string, destination: string) {
  pushEvent("cta_click", { cta_label: ctaLabel, destination });
}

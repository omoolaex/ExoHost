const WHMCS_BASE = process.env.WHMCS_API_URL ?? "https://clients.exohost.com.ng";
const WHMCS_ID = process.env.WHMCS_API_IDENTIFIER ?? "";
const WHMCS_SECRET = process.env.WHMCS_API_SECRET ?? "";

// --- Types ---

export type WhmcsPricingPeriods = {
  monthly: string;
  quarterly: string;
  semiannually: string;
  annually: string;
  biennially: string;
  triennially: string;
};

export type WhmcsProduct = {
  pid: number;
  gid: number;
  type: string;
  name: string;
  description: string;
  pricing: Partial<Record<string, WhmcsPricingPeriods>>;
};

export type WhmcsProductsResponse = {
  result: "success" | "error";
  totalresults: number;
  products: { product: WhmcsProduct[] };
  message?: string;
};

export type WhmcsTldPricingResponse = {
  result: "success" | "error";
  pricing: Record<string, { register: Record<string, string>; renew: Record<string, string> }>;
};

// --- Internal ---

function credentialsSet() {
  return Boolean(WHMCS_ID && WHMCS_SECRET);
}

async function whmcsPost<T>(action: string, params: Record<string, string> = {}): Promise<T> {
  const body = new URLSearchParams({
    identifier: WHMCS_ID,
    secret: WHMCS_SECRET,
    action,
    responsetype: "json",
    ...params,
  });

  const res = await fetch(`${WHMCS_BASE}/includes/api.php`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`WHMCS API ${action} failed: ${res.status}`);

  // WHMCS may respond with a non-UTF-8 Content-Type charset, causing res.json()
  // to mis-decode multi-byte characters (e.g. ₦ → "â¦"). Force UTF-8 via ArrayBuffer.
  const buf = await res.arrayBuffer();
  const json = JSON.parse(new TextDecoder("utf-8").decode(buf));
  if (json.result === "error") throw new Error(`WHMCS error (${action}): ${json.message}`);
  return json as T;
}

// --- Public API ---

export async function getProducts(gid?: number): Promise<WhmcsProductsResponse | null> {
  if (!credentialsSet()) return null;
  return whmcsPost<WhmcsProductsResponse>("GetProducts", gid ? { gid: String(gid) } : {});
}

export async function getDomainPricing(): Promise<WhmcsTldPricingResponse | null> {
  if (!credentialsSet()) return null;
  return whmcsPost<WhmcsTldPricingResponse>("GetTLDPricing");
}

export async function checkDomainAvailability(domain: string): Promise<unknown> {
  if (!credentialsSet()) return null;
  return whmcsPost("DomainWhois", { domain });
}

export async function getAnnouncements(): Promise<unknown> {
  if (!credentialsSet()) return null;
  return whmcsPost("GetAnnouncements");
}

export type WhmcsGroup = {
  id: number;
  name: string;
  hidden: string; // "0" = visible, "1" = hidden
};

export type WhmcsGroupsResponse = {
  result: "success" | "error";
  totalresults: number;
  groups: { group: WhmcsGroup[] };
  message?: string;
};

export async function getProductGroups(): Promise<WhmcsGroupsResponse | null> {
  if (!credentialsSet()) return null;
  try {
    return await whmcsPost<WhmcsGroupsResponse>("GetProductGroups");
  } catch {
    return null;
  }
}

// Formats a WHMCS price string ("2500.00") → "2,500.00". Returns null for unavailable (-1).
export function formatWhmcsPrice(price: string | undefined): string | null {
  if (!price) return null;
  const num = parseFloat(price);
  if (num < 0) return null;
  return num.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

import { NextResponse } from "next/server";
import { checkDomainAvailability } from "@/lib/whmcs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const domain = searchParams.get("domain");

  if (!domain) {
    return NextResponse.json({ error: "domain parameter required" }, { status: 400 });
  }

  try {
    const data = await checkDomainAvailability(domain);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to check domain" }, { status: 500 });
  }
}

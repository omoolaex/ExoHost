import { NextResponse } from "next/server";
import { getDomainPricing } from "@/lib/whmcs";

export const revalidate = 86400; // 24 hours — pricing changes infrequently

export async function GET() {
  try {
    const data = await getDomainPricing();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch TLD pricing" }, { status: 500 });
  }
}

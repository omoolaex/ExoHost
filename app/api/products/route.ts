import { NextResponse } from "next/server";
import { getProducts } from "@/lib/whmcs";

export const revalidate = 3600;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const gid = searchParams.get("gid");

  try {
    const data = await getProducts(gid ? Number(gid) : undefined);
    return NextResponse.json(data);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error("[/api/products]", detail);
    return NextResponse.json(
      { error: "Failed to fetch products", detail },
      { status: 500 }
    );
  }
}

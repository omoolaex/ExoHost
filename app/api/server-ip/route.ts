import { NextResponse } from "next/server";

// Temporary diagnostic route — remove after whitelisting the server IP in WHMCS.
export async function GET() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const { ip } = await res.json();
    return NextResponse.json({ serverIp: ip });
  } catch {
    return NextResponse.json({ error: "Could not determine server IP" }, { status: 500 });
  }
}

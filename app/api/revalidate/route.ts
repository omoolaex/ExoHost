import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const HOSTING_SLUGS = ["web-hosting", "wordpress-hosting", "email-hosting"];

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const secret = req.nextUrl.searchParams.get("secret");

  // Vercel Cron sends: Authorization: Bearer <CRON_SECRET>
  const validCron = process.env.CRON_SECRET && authHeader === `Bearer ${process.env.CRON_SECRET}`;
  // Manual trigger: ?secret=<REVALIDATION_SECRET>
  const validManual = secret && secret === process.env.REVALIDATION_SECRET;

  if (!validCron && !validManual) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidatePath("/", "page");
  for (const slug of HOSTING_SLUGS) {
    revalidatePath(`/hosting/${slug}`, "page");
  }

  return NextResponse.json({
    revalidated: true,
    source: validCron ? "cron" : "manual",
    paths: ["/", ...HOSTING_SLUGS.map((s) => `/hosting/${s}`)],
    timestamp: new Date().toISOString(),
  });
}

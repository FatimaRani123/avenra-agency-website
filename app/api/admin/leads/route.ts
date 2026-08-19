import { NextResponse } from "next/server";

import { getLeadDashboard, parseLeadFilters } from "@/lib/leads";
import { getAdminApiAccess } from "@/lib/security/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const access = await getAdminApiAccess();

  if (!access.ok) {
    return NextResponse.json(
      { message: access.reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
      { status: access.reason === "unauthenticated" ? 401 : 403 },
    );
  }

  const { searchParams } = new URL(request.url);
  const data = await getLeadDashboard(parseLeadFilters(Object.fromEntries(searchParams.entries())));

  return NextResponse.json(data, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { updateLeadStatus } from "@/lib/leads";
import { getAdminApiAccess } from "@/lib/security/admin";
import { LEAD_STATUSES } from "@/types/lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const paramsSchema = z.object({ leadId: z.string().cuid() });
const updateSchema = z.object({ status: z.enum(LEAD_STATUSES) });

export async function PATCH(request: Request, context: { params: Promise<{ leadId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) {
    return NextResponse.json(
      { message: access.reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
      { status: access.reason === "unauthenticated" ? 401 : 403 },
    );
  }

  const params = paramsSchema.safeParse(await context.params);
  const body = updateSchema.safeParse(await request.json().catch(() => null));

  if (!params.success || !body.success) {
    return NextResponse.json({ message: "Invalid lead update." }, { status: 400 });
  }

  const updated = await updateLeadStatus(params.data.leadId, body.data.status);

  if (!updated) {
    return NextResponse.json({ message: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, status: body.data.status });
}

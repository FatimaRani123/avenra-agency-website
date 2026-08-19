import { NextResponse } from "next/server";

import { createLead } from "@/lib/leads";
import { notifyNewLead } from "@/lib/notifications/new-lead";
import { consumeRateLimit, getRequestIdentifier, getRequestMetadata } from "@/lib/security/rate-limit";
import { projectBriefSchema } from "@/lib/validations/project-brief";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 6;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");

  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ message: "Your request is too large." }, { status: 413 });
  }

  const rateLimit = consumeRateLimit(
    `contact:${getRequestIdentifier(request)}`,
    RATE_LIMIT_MAX_REQUESTS,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Too many requests. Please wait a few minutes before trying again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = projectBriefSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422, headers: { "X-RateLimit-Remaining": String(rateLimit.remaining) } },
    );
  }

  // Bots often fill hidden fields. A quiet success response prevents them from tuning their payload.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true }, { headers: { "X-RateLimit-Remaining": String(rateLimit.remaining) } });
  }

  try {
    const lead = await createLead(parsed.data, getRequestMetadata(request));

    try {
      await notifyNewLead(lead);
    } catch (error) {
      // The lead already exists in the database, so a temporary email failure must not fail the visitor's request.
      console.error("Lead notification failed", error);
    }

    return NextResponse.json(
      {
        ok: true,
        lead: { id: lead.id, createdAt: lead.createdAt.toISOString() },
        message: "Thanks — your project brief has been received.",
      },
      { status: 201, headers: { "X-RateLimit-Remaining": String(rateLimit.remaining) } },
    );
  } catch (error) {
    console.error("Contact form submission failed", error);

    return NextResponse.json(
      { message: "We could not save your brief. Please try again in a moment." },
      { status: 500, headers: { "X-RateLimit-Remaining": String(rateLimit.remaining) } },
    );
  }
}

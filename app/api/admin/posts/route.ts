import { NextResponse } from "next/server";

import { createPost, getPosts } from "@/lib/posts";
import { getAdminApiAccess } from "@/lib/security/admin";
import { postSchema } from "@/lib/validations/post";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function accessDeniedResponse(reason: "unauthenticated" | "forbidden") {
  return NextResponse.json(
    { message: reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
    { status: reason === "unauthenticated" ? 401 : 403 },
  );
}

function isPrismaKnownError(error: unknown, code: string) {
  return typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === code;
}

export async function GET() {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const posts = await getPosts();

  return NextResponse.json({ posts }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const parsed = postSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Check the highlighted article details.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  try {
    const post = await createPost(parsed.data);

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    if (isPrismaKnownError(error, "P2002")) {
      return NextResponse.json(
        { message: "That URL slug is already in use. Choose a unique slug." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "The article could not be created. Please try again." },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { deletePost, getPost, updatePost, updatePostStatus } from "@/lib/posts";
import { getAdminApiAccess } from "@/lib/security/admin";
import { postSchema, postStatusSchema } from "@/lib/validations/post";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const paramsSchema = z.object({ postId: z.string().cuid() });

function accessDeniedResponse(reason: "unauthenticated" | "forbidden") {
  return NextResponse.json(
    { message: reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
    { status: reason === "unauthenticated" ? 401 : 403 },
  );
}

export async function GET(_request: Request, context: { params: Promise<{ postId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) return NextResponse.json({ message: "Invalid article id." }, { status: 400 });

  const post = await getPost(params.data.postId);

  if (!post) return NextResponse.json({ message: "Article not found." }, { status: 404 });

  return NextResponse.json({ post }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function PATCH(request: Request, context: { params: Promise<{ postId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) return NextResponse.json({ message: "Invalid article id." }, { status: 400 });

  const payload = await request.json().catch(() => null);
  const statusOnly = postStatusSchema.safeParse(payload);

  if (statusOnly.success) {
    const post = await updatePostStatus(params.data.postId, statusOnly.data.status);

    if (!post) return NextResponse.json({ message: "Article not found." }, { status: 404 });

    return NextResponse.json({ post });
  }

  const parsed = postSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Check the highlighted article details.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  try {
    const post = await updatePost(params.data.postId, parsed.data);

    if (!post) return NextResponse.json({ message: "Article not found." }, { status: 404 });

    return NextResponse.json({ post });
  } catch (error) {
    const isDuplicateSlug = typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002";

    if (isDuplicateSlug) {
      return NextResponse.json(
        { message: "That URL slug is already in use. Choose a unique slug." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "The article could not be saved. Please try again." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ postId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) return NextResponse.json({ message: "Invalid article id." }, { status: 400 });

  const post = await getPost(params.data.postId);

  if (!post) return NextResponse.json({ message: "Article not found." }, { status: 404 });

  await deletePost(params.data.postId);

  return NextResponse.json({ ok: true });
}

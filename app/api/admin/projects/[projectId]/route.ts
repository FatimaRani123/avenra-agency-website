import { NextResponse } from "next/server";
import { z } from "zod";

import { deleteProject, getProject, updateProject, updateProjectStatus } from "@/lib/projects";
import { getAdminApiAccess } from "@/lib/security/admin";
import { projectSchema, projectStatusSchema } from "@/lib/validations/project";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const paramsSchema = z.object({ projectId: z.string().cuid() });

function accessDeniedResponse(reason: "unauthenticated" | "forbidden") {
  return NextResponse.json(
    { message: reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
    { status: reason === "unauthenticated" ? 401 : 403 },
  );
}

export async function GET(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) {
    return NextResponse.json({ message: "Invalid project id." }, { status: 400 });
  }

  const project = await getProject(params.data.projectId);

  if (!project) {
    return NextResponse.json({ message: "Project not found." }, { status: 404 });
  }

  return NextResponse.json({ project }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function PATCH(request: Request, context: { params: Promise<{ projectId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) {
    return NextResponse.json({ message: "Invalid project id." }, { status: 400 });
  }

  const payload = await request.json().catch(() => null);
  const statusOnly = projectStatusSchema.safeParse(payload);

  if (statusOnly.success) {
    const project = await updateProjectStatus(params.data.projectId, statusOnly.data.status);

    if (!project) {
      return NextResponse.json({ message: "Project not found." }, { status: 404 });
    }

    return NextResponse.json({ project });
  }

  const parsed = projectSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Check the highlighted project details.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  try {
    const project = await updateProject(params.data.projectId, parsed.data);

    if (!project) {
      return NextResponse.json({ message: "Project not found." }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    const isDuplicateLead = typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002";

    if (isDuplicateLead) {
      return NextResponse.json(
        { message: "This lead is already linked to another project." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "The project could not be saved. Please try again." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);

  if (!params.success) {
    return NextResponse.json({ message: "Invalid project id." }, { status: 400 });
  }

  const project = await getProject(params.data.projectId);

  if (!project) {
    return NextResponse.json({ message: "Project not found." }, { status: 404 });
  }

  await deleteProject(params.data.projectId);

  return NextResponse.json({ ok: true });
}

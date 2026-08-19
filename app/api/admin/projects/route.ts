import { NextResponse } from "next/server";

import { createProject, getProjects } from "@/lib/projects";
import { getAdminApiAccess } from "@/lib/security/admin";
import { projectSchema } from "@/lib/validations/project";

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

  const projects = await getProjects();

  return NextResponse.json({ projects }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const parsed = projectSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Check the highlighted project details.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  try {
    const project = await createProject(parsed.data);

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    if (isPrismaKnownError(error, "P2002")) {
      return NextResponse.json(
        { message: "This lead is already linked to another project." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "The project could not be created. Please try again." },
      { status: 500 },
    );
  }
}

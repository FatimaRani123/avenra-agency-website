import { NextResponse } from "next/server";
import { z } from "zod";

import { addProjectUpdate, getProject } from "@/lib/projects";
import { getAdminApiAccess } from "@/lib/security/admin";
import { projectUpdateSchema } from "@/lib/validations/project";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const paramsSchema = z.object({ projectId: z.string().cuid() });

function accessDeniedResponse(reason: "unauthenticated" | "forbidden") {
  return NextResponse.json(
    { message: reason === "unauthenticated" ? "Sign in required." : "Admin access required." },
    { status: reason === "unauthenticated" ? 401 : 403 },
  );
}

export async function POST(request: Request, context: { params: Promise<{ projectId: string }> }) {
  const access = await getAdminApiAccess();

  if (!access.ok) return accessDeniedResponse(access.reason);

  const params = paramsSchema.safeParse(await context.params);
  const parsed = projectUpdateSchema.safeParse(await request.json().catch(() => null));

  if (!params.success || !parsed.success) {
    return NextResponse.json(
      {
        message: "Check the update details and try again.",
        fieldErrors: parsed.success ? undefined : parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const project = await getProject(params.data.projectId);

  if (!project) {
    return NextResponse.json({ message: "Project not found." }, { status: 404 });
  }

  const update = await addProjectUpdate(params.data.projectId, parsed.data, access.userId);

  return NextResponse.json({ update }, { status: 201 });
}

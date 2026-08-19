import "server-only";
import { prisma } from "@/lib/prisma";
import type { ProjectInput, ProjectUpdateInput } from "@/lib/validations/project";

const projectListSelect = {
  id: true, name: true, clientName: true, company: true, status: true, progress: true,
  targetDate: true, updatedAt: true, _count: { select: { updates: true } },
} as const;

function projectData(input: ProjectInput) {
  return {
    name: input.name, clientName: input.clientName, clientEmail: input.clientEmail || null,
    company: input.company || null, description: input.description, status: input.status,
    progress: input.progress, budget: input.budget || null,
    startDate: input.startDate ? new Date(input.startDate) : null,
    targetDate: input.targetDate ? new Date(input.targetDate) : null,
    leadId: input.leadId || null,
  };
}

export async function getProjects() {
  return prisma.project.findMany({ select: projectListSelect, orderBy: [{ status: "asc" }, { updatedAt: "desc" }] });
}

export async function getProject(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: { lead: { select: { id: true, name: true, email: true, company: true } }, updates: { orderBy: { createdAt: "desc" } } },
  });
}

export async function createProject(input: ProjectInput) {
  return prisma.project.create({
    data: {
      ...projectData(input),
      completedAt: input.status === "COMPLETED" ? new Date() : null,
    },
  });
}

export async function updateProject(id: string, input: ProjectInput) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { completedAt: true },
  });

  if (!existing) return null;

  return prisma.project.update({
    where: { id },
    data: {
      ...projectData(input),
      completedAt: input.status === "COMPLETED" ? existing.completedAt ?? new Date() : null,
    },
  });
}

export async function updateProjectStatus(id: string, status: ProjectInput["status"]) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { completedAt: true },
  });

  if (!existing) return null;

  return prisma.project.update({
    where: { id },
    data: {
      status,
      completedAt: status === "COMPLETED" ? existing.completedAt ?? new Date() : null,
    },
  });
}

export async function deleteProject(id: string) {
  return prisma.project.delete({ where: { id } });
}

export async function addProjectUpdate(projectId: string, input: ProjectUpdateInput, userId: string) {
  return prisma.$transaction(async (tx) => {
    const update = await tx.projectUpdate.create({ data: { projectId, title: input.title, body: input.body, progress: input.progress, isClientVisible: input.isClientVisible, createdBy: userId } });
    if (typeof input.progress === "number") await tx.project.update({ where: { id: projectId }, data: { progress: input.progress } });
    return update;
  });
}

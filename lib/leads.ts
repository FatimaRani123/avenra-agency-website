import "server-only";

import type { ProjectBriefInput } from "@/lib/validations/project-brief";
import { prisma } from "@/lib/prisma";
import type { LeadListItem, LeadStatus, LeadStatusFilter } from "@/types/lead";
import { isLeadStatus } from "@/types/lead";

const LEADS_PER_PAGE = 20;

type SearchParamValue = string | string[] | undefined;

export type LeadFilters = {
  status: LeadStatusFilter;
  query: string;
  page: number;
};

type RequestMetadata = {
  userAgent: string | null;
  referer: string | null;
};

function singleValue(value: SearchParamValue) {
  return typeof value === "string" ? value : "";
}

function toLeadListItem(lead: {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  status: LeadStatus;
  createdAt: Date;
  notificationSentAt: Date | null;
}): LeadListItem {
  return {
    ...lead,
    createdAt: lead.createdAt.toISOString(),
    notificationSentAt: lead.notificationSentAt?.toISOString() ?? null,
  };
}

export function parseLeadFilters(values: Record<string, SearchParamValue>): LeadFilters {
  const statusParam = singleValue(values.status).toUpperCase();
  const pageParam = Number.parseInt(singleValue(values.page), 10);

  return {
    status: isLeadStatus(statusParam) ? statusParam : "ALL",
    query: singleValue(values.q).trim().slice(0, 100),
    page: Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1,
  };
}

export async function createLead(input: ProjectBriefInput, metadata: RequestMetadata) {
  return prisma.lead.create({
    data: {
      name: input.name,
      email: input.email,
      company: input.company,
      service: input.service,
      budget: input.budget,
      timeline: input.timeline,
      message: input.message,
      userAgent: metadata.userAgent,
      referer: metadata.referer,
    },
  });
}

export async function getLeadDashboard(filters: LeadFilters) {
  const where = {
    ...(filters.status !== "ALL" ? { status: filters.status } : {}),
    ...(filters.query
      ? {
          OR: [
            { name: { contains: filters.query, mode: "insensitive" as const } },
            { email: { contains: filters.query, mode: "insensitive" as const } },
            { company: { contains: filters.query, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [filteredTotal, total, newCount, qualifiedCount] = await Promise.all([
    prisma.lead.count({ where }),
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.count({ where: { status: "QUALIFIED" } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredTotal / LEADS_PER_PAGE));
  const page = Math.min(filters.page, totalPages);
  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * LEADS_PER_PAGE,
    take: LEADS_PER_PAGE,
    select: {
      id: true,
      name: true,
      email: true,
      company: true,
      service: true,
      budget: true,
      timeline: true,
      message: true,
      status: true,
      createdAt: true,
      notificationSentAt: true,
    },
  });

  return {
    leads: leads.map(toLeadListItem),
    filters: { ...filters, page },
    pagination: {
      page,
      totalPages,
      total: filteredTotal,
      pageSize: LEADS_PER_PAGE,
    },
    stats: {
      total,
      new: newCount,
      qualified: qualifiedCount,
    },
  };
}

export async function updateLeadStatus(leadId: string, status: LeadStatus) {
  const result = await prisma.lead.updateMany({
    where: { id: leadId },
    data: { status },
  });

  return result.count > 0;
}

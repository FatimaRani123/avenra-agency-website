import Link from "next/link";

import type { LeadFilters } from "@/lib/leads";

type DashboardPaginationProps = {
  filters: LeadFilters;
  page: number;
  totalPages: number;
};

function getPageHref(filters: LeadFilters, page: number) {
  const params = new URLSearchParams();

  if (filters.query) params.set("q", filters.query);
  if (filters.status !== "ALL") params.set("status", filters.status);
  params.set("page", String(page));

  return `/dashboard?${params.toString()}`;
}

export function DashboardPagination({ filters, page, totalPages }: DashboardPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="dashboard-pagination" aria-label="Lead pages">
      {page > 1 ? <Link href={getPageHref(filters, page - 1)}>Previous</Link> : <span>Previous</span>}
      <p>Page {page} of {totalPages}</p>
      {page < totalPages ? <Link href={getPageHref(filters, page + 1)}>Next</Link> : <span>Next</span>}
    </nav>
  );
}

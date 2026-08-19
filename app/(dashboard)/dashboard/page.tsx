import type { Metadata } from "next";

import { DashboardPagination } from "@/components/dashboard/DashboardPagination";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { LeadFilters } from "@/components/dashboard/LeadFilters";
import { LeadTable } from "@/components/dashboard/LeadTable";
import { getLeadDashboard, parseLeadFilters } from "@/lib/leads";

export const metadata: Metadata = {
  title: "Lead dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type DashboardPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const filters = parseLeadFilters(await searchParams);
  const dashboard = await getLeadDashboard(filters);

  return (
    <div className="dashboard-content">
      <header className="dashboard-header">
        <div>
          <p className="section-eyebrow">STEP 8 — LEAD COMMAND CENTRE</p>
          <h1>Keep momentum with the right leads.</h1>
          <p>Every submitted project brief lands here. Review context, qualify opportunities, and keep your pipeline honest.</p>
        </div>
      </header>

      <DashboardStats stats={dashboard.stats} />

      <section className="dashboard-panel" aria-labelledby="lead-list-heading">
        <div className="dashboard-panel-header">
          <div>
            <p className="section-eyebrow">PROJECT ENQUIRIES</p>
            <h2 id="lead-list-heading">Lead inbox</h2>
          </div>
          <p>{dashboard.pagination.total} matching {dashboard.pagination.total === 1 ? "lead" : "leads"}</p>
        </div>

        <LeadFilters filters={dashboard.filters} />
        <LeadTable leads={dashboard.leads} />
        <DashboardPagination
          filters={dashboard.filters}
          page={dashboard.pagination.page}
          totalPages={dashboard.pagination.totalPages}
        />
      </section>
    </div>
  );
}

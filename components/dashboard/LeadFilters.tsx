import { Search } from "lucide-react";

import type { LeadFilters } from "@/lib/leads";
import { LEAD_STATUSES, LEAD_STATUS_META } from "@/types/lead";

export function LeadFilters({ filters }: { filters: LeadFilters }) {
  return (
    <form action="/dashboard" className="lead-filters" method="GET">
      <label className="lead-search" htmlFor="lead-search">
        <Search aria-hidden="true" />
        <span className="sr-only">Search leads</span>
        <input defaultValue={filters.query} id="lead-search" name="q" placeholder="Search name, email, or company" type="search" />
      </label>

      <label className="lead-status-filter" htmlFor="lead-status-filter">
        <span className="sr-only">Filter by status</span>
        <select defaultValue={filters.status} id="lead-status-filter" name="status">
          <option value="ALL">All statuses</option>
          {LEAD_STATUSES.map((status) => (
            <option key={status} value={status}>{LEAD_STATUS_META[status].label}</option>
          ))}
        </select>
      </label>

      <button className="dashboard-button" type="submit">Filter</button>
    </form>
  );
}

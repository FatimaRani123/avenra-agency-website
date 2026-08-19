import type { LeadStatus } from "@/types/lead";
import { LEAD_STATUS_META } from "@/types/lead";

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  const meta = LEAD_STATUS_META[status];

  return <span className={`lead-status-badge status-${meta.tone}`}>{meta.label}</span>;
}

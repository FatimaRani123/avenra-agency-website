import { Mail, Send } from "lucide-react";

import { LeadStatusBadge } from "@/components/dashboard/LeadStatusBadge";
import { LeadStatusSelect } from "@/components/dashboard/LeadStatusSelect";
import type { LeadListItem } from "@/types/lead";

type LeadTableProps = {
  leads: LeadListItem[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function LeadTable({ leads }: LeadTableProps) {
  if (!leads.length) {
    return (
      <div className="dashboard-empty">
        <Mail aria-hidden="true" />
        <h2>No leads match this view.</h2>
        <p>When a visitor sends a project brief, it will appear here automatically.</p>
      </div>
    );
  }

  return (
    <div className="lead-table-wrap">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Project signal</th>
            <th>Received</th>
            <th>Current status</th>
            <th><span className="sr-only">Update status</span></th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td data-label="Lead">
                <strong>{lead.name}</strong>
                <a href={`mailto:${lead.email}`}>{lead.email}</a>
                <span>{lead.company}</span>
              </td>
              <td data-label="Project signal">
                <strong>{lead.service}</strong>
                <span>{lead.budget} · {lead.timeline}</span>
                <p title={lead.message}>{lead.message}</p>
              </td>
              <td data-label="Received">
                <span>{formatDate(lead.createdAt)}</span>
                <small>{lead.notificationSentAt ? <><Send aria-hidden="true" /> Notification sent</> : "Notification pending"}</small>
              </td>
              <td data-label="Current status"><LeadStatusBadge status={lead.status} /></td>
              <td data-label="Update"><LeadStatusSelect initialStatus={lead.status} leadId={lead.id} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { LeadStatus } from "@/types/lead";
import { LEAD_STATUSES, LEAD_STATUS_META } from "@/types/lead";

type LeadStatusSelectProps = {
  leadId: string;
  initialStatus: LeadStatus;
};

export function LeadStatusSelect({ initialStatus, leadId }: LeadStatusSelectProps) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function updateStatus(nextStatus: LeadStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    setMessage("");

    startTransition(async () => {
      try {
        const response = await fetch(`/api/admin/leads/${leadId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        });

        if (!response.ok) {
          throw new Error("The update could not be saved.");
        }

        setMessage("Saved");
        router.refresh();
      } catch {
        setStatus(previousStatus);
        setMessage("Could not save. Try again.");
      }
    });
  }

  return (
    <div className="lead-status-control">
      <label className="sr-only" htmlFor={`lead-status-${leadId}`}>Update lead status</label>
      <select
        disabled={isPending}
        id={`lead-status-${leadId}`}
        onChange={(event) => updateStatus(event.target.value as LeadStatus)}
        value={status}
      >
        {LEAD_STATUSES.map((option) => (
          <option key={option} value={option}>{LEAD_STATUS_META[option].label}</option>
        ))}
      </select>
      <span aria-live="polite" className="lead-status-message">{isPending ? "Saving…" : message}</span>
    </div>
  );
}

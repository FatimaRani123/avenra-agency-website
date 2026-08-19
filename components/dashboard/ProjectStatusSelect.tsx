"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { ProjectStatus } from "@/types/project";
import { PROJECT_STATUSES, PROJECT_STATUS_META } from "@/types/project";

type ProjectStatusSelectProps = {
  initialStatus: ProjectStatus;
  projectId: string;
};

export function ProjectStatusSelect({ initialStatus, projectId }: ProjectStatusSelectProps) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function updateStatus(nextStatus: ProjectStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    setMessage("");

    startTransition(async () => {
      try {
        const response = await fetch(`/api/admin/projects/${projectId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        });

        if (!response.ok) throw new Error("Status update failed.");

        setMessage("Saved");
        router.refresh();
      } catch {
        setStatus(previousStatus);
        setMessage("Could not save. Try again.");
      }
    });
  }

  return (
    <div className="project-status-control">
      <label className="sr-only" htmlFor={`project-status-${projectId}`}>Update project status</label>
      <select
        disabled={isPending}
        id={`project-status-${projectId}`}
        onChange={(event) => updateStatus(event.target.value as ProjectStatus)}
        value={status}
      >
        {PROJECT_STATUSES.map((option) => (
          <option key={option} value={option}>{PROJECT_STATUS_META[option].label}</option>
        ))}
      </select>
      <span aria-live="polite" className="project-status-message">{isPending ? "Saving…" : message}</span>
    </div>
  );
}

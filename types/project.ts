export const PROJECT_STATUSES = ["DISCOVERY", "IN_PROGRESS", "IN_REVIEW", "ON_HOLD", "COMPLETED", "CANCELLED"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_STATUS_META: Record<ProjectStatus, { label: string; tone: string }> = {
  DISCOVERY: { label: "Discovery", tone: "discovery" },
  IN_PROGRESS: { label: "In progress", tone: "progress" },
  IN_REVIEW: { label: "In review", tone: "review" },
  ON_HOLD: { label: "On hold", tone: "hold" },
  COMPLETED: { label: "Completed", tone: "completed" },
  CANCELLED: { label: "Cancelled", tone: "cancelled" },
};

export function isProjectStatus(value: string): value is ProjectStatus {
  return PROJECT_STATUSES.includes(value as ProjectStatus);
}

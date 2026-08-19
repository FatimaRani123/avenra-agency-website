import type { ProjectStatus } from "@/types/project";
import { PROJECT_STATUS_META } from "@/types/project";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const meta = PROJECT_STATUS_META[status];

  return <span className={`project-status-badge project-status-${meta.tone}`}>{meta.label}</span>;
}

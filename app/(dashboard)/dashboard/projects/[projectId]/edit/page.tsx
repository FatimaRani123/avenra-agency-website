import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectForm } from "@/components/dashboard/ProjectForm";
import { getProject } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Edit project",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type EditProjectPageProps = {
  params: Promise<{ projectId: string }>;
};

function toDateInput(value: Date | null) {
  return value ? value.toISOString().slice(0, 10) : null;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  if (!project) notFound();

  return (
    <div className="dashboard-content project-editor-page">
      <header className="dashboard-header project-editor-header">
        <div>
          <p className="section-eyebrow">PROJECT EDITOR</p>
          <h1>Keep the delivery story true.</h1>
          <p>Update the brief, commercial context, and delivery plan as the work becomes clearer.</p>
        </div>
      </header>

      <section className="dashboard-panel project-form-panel">
        <ProjectForm
          project={{
            id: project.id,
            name: project.name,
            clientName: project.clientName,
            clientEmail: project.clientEmail,
            company: project.company,
            description: project.description,
            status: project.status,
            progress: project.progress,
            budget: project.budget,
            startDate: toDateInput(project.startDate),
            targetDate: toDateInput(project.targetDate),
            leadId: project.leadId,
          }}
        />
      </section>
    </div>
  );
}

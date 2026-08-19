import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, CheckCircle2, ClipboardList, Mail, Pencil, Target } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectActions } from "@/components/dashboard/ProjectActions";
import { ProjectStatusBadge } from "@/components/dashboard/ProjectStatusBadge";
import { ProjectStatusSelect } from "@/components/dashboard/ProjectStatusSelect";
import { ProjectUpdateForm } from "@/components/dashboard/ProjectUpdateForm";
import { getProject } from "@/lib/projects";

export const dynamic = "force-dynamic";

type ProjectDetailPageProps = {
  params: Promise<{ projectId: string }>;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

function formatDate(value: Date | null) {
  return value ? dateFormatter.format(value) : "Not set";
}

function formatDateTime(value: Date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(value);
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const project = await getProject(projectId);

  return {
    title: project ? project.name : "Project not found",
    robots: { index: false, follow: false },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  if (!project) notFound();

  return (
    <div className="dashboard-content project-detail-page">
      <Link className="project-back-link" href="/dashboard/projects"><ArrowLeft aria-hidden="true" /> All projects</Link>

      <header className="project-detail-header">
        <div>
          <div className="project-detail-status-row">
            <ProjectStatusBadge status={project.status} />
            <span>{project.company || project.clientName}</span>
          </div>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
        </div>
        <div className="project-detail-header-actions">
          <ProjectStatusSelect initialStatus={project.status} projectId={project.id} />
          <Link className="dashboard-button project-edit-button" href={`/dashboard/projects/${project.id}/edit`}><Pencil aria-hidden="true" /> Edit project</Link>
        </div>
      </header>

      <div className="project-overview-grid">
        <section className="dashboard-panel project-progress-panel" aria-labelledby="project-progress-heading">
          <div className="project-panel-heading">
            <div>
              <p className="section-eyebrow">DELIVERY PULSE</p>
              <h2 id="project-progress-heading">{project.progress}% complete</h2>
            </div>
            <Target aria-hidden="true" />
          </div>
          <div aria-label={`${project.progress}% complete`} className="project-progress-track project-progress-track-large"><i style={{ width: `${project.progress}%` }} /></div>
          <p>Update progress from the project editor or attach it to a delivery update below.</p>
        </section>

        <section className="dashboard-panel project-facts-panel" aria-label="Project details">
          <div className="project-fact"><CalendarDays aria-hidden="true" /><span>Start date</span><strong>{formatDate(project.startDate)}</strong></div>
          <div className="project-fact"><Target aria-hidden="true" /><span>Target date</span><strong>{formatDate(project.targetDate)}</strong></div>
          <div className="project-fact"><CheckCircle2 aria-hidden="true" /><span>Project value</span><strong>{project.budget || "Not set"}</strong></div>
        </section>

        <section className="dashboard-panel project-contact-panel" aria-label="Client contact">
          <p className="section-eyebrow">CLIENT CONTACT</p>
          <h2>{project.clientName}</h2>
          {project.company ? <p>{project.company}</p> : null}
          {project.clientEmail ? <a href={`mailto:${project.clientEmail}`}><Mail aria-hidden="true" /> {project.clientEmail}</a> : <span>No email recorded</span>}
          {project.lead ? <Link href="/dashboard"><ClipboardList aria-hidden="true" /> Linked lead: {project.lead.name}</Link> : null}
        </section>
      </div>

      <div className="project-detail-columns">
        <section className="dashboard-panel project-timeline-panel" aria-labelledby="project-timeline-heading">
          <div className="dashboard-panel-header">
            <div>
              <p className="section-eyebrow">MOMENTUM LOG</p>
              <h2 id="project-timeline-heading">Project timeline</h2>
            </div>
            <p>{project.updates.length} {project.updates.length === 1 ? "entry" : "entries"}</p>
          </div>

          {project.updates.length === 0 ? (
            <div className="project-timeline-empty">
              <ClipboardList aria-hidden="true" />
              <p>No updates yet. Add the first decision, milestone, or next step.</p>
            </div>
          ) : (
            <ol className="project-timeline">
              {project.updates.map((update) => (
                <li key={update.id}>
                  <span className="project-timeline-dot" aria-hidden="true" />
                  <div className="project-timeline-card">
                    <div>
                      <h3>{update.title}</h3>
                      <time dateTime={update.createdAt.toISOString()}>{formatDateTime(update.createdAt)}</time>
                    </div>
                    {typeof update.progress === "number" ? <strong className="project-update-progress">{update.progress}%</strong> : null}
                    <p>{update.body}</p>
                    {update.isClientVisible ? <span className="project-client-share">Ready to share with client</span> : null}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        <aside className="project-update-aside">
          <ProjectUpdateForm projectId={project.id} />
          <ProjectActions projectId={project.id} projectName={project.name} />
        </aside>
      </div>
    </div>
  );
}

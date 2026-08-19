import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Plus } from "lucide-react";
import Link from "next/link";

import { ProjectStatusBadge } from "@/components/dashboard/ProjectStatusBadge";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(value: Date | null) {
  return value ? dateFormatter.format(value) : "No target date";
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="dashboard-content projects-dashboard">
      <header className="dashboard-header projects-dashboard-header">
        <div>
          <p className="section-eyebrow">STEP 9 — PROJECT OPERATIONS</p>
          <h1>Turn good briefs into well-run work.</h1>
          <p>Keep every active engagement, delivery date, and decision trail in one calm internal workspace.</p>
        </div>
        <Link className="dashboard-button project-create-button" href="/dashboard/projects/new">
          <Plus aria-hidden="true" /> New project
        </Link>
      </header>

      {projects.length === 0 ? (
        <section className="dashboard-empty project-empty-state">
          <BriefcaseBusiness aria-hidden="true" />
          <h2>Your project board is ready.</h2>
          <p>Create the first project once a lead becomes real work. You can then track status, progress, dates, and delivery updates here.</p>
          <Link className="dashboard-button" href="/dashboard/projects/new"><Plus aria-hidden="true" /> Create first project</Link>
        </section>
      ) : (
        <section className="dashboard-panel" aria-labelledby="project-list-heading">
          <div className="dashboard-panel-header">
            <div>
              <p className="section-eyebrow">DELIVERY BOARD</p>
              <h2 id="project-list-heading">All projects</h2>
            </div>
            <p>{projects.length} {projects.length === 1 ? "project" : "projects"} in your workspace</p>
          </div>

          <div className="project-list" role="list">
            {projects.map((project) => (
              <article className="project-list-item" key={project.id} role="listitem">
                <div className="project-list-main">
                  <div className="project-list-title-row">
                    <ProjectStatusBadge status={project.status} />
                    <span>{project.company || project.clientName}</span>
                  </div>
                  <h3><Link href={`/dashboard/projects/${project.id}`}>{project.name}</Link></h3>
                  <p>{project.clientName}{project.company ? ` · ${project.company}` : ""}</p>
                </div>

                <div className="project-list-progress">
                  <div><span>Progress</span><strong>{project.progress}%</strong></div>
                  <div aria-label={`${project.progress}% complete`} className="project-progress-track"><i style={{ width: `${project.progress}%` }} /></div>
                </div>

                <div className="project-list-due">
                  <CalendarDays aria-hidden="true" />
                  <span>Target</span>
                  <strong>{formatDate(project.targetDate)}</strong>
                </div>

                <div className="project-list-meta">
                  <span>{project._count.updates} {project._count.updates === 1 ? "update" : "updates"}</span>
                  <Link aria-label={`Open ${project.name}`} href={`/dashboard/projects/${project.id}`}><ArrowUpRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

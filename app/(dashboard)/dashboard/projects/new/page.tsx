import type { Metadata } from "next";

import { ProjectForm } from "@/components/dashboard/ProjectForm";

export const metadata: Metadata = {
  title: "New project",
  robots: { index: false, follow: false },
};

export default function NewProjectPage() {
  return (
    <div className="dashboard-content project-editor-page">
      <header className="dashboard-header project-editor-header">
        <div>
          <p className="section-eyebrow">NEW PROJECT</p>
          <h1>Give the work a clear home.</h1>
          <p>Start with the delivery context your future self will need—not a blank spreadsheet.</p>
        </div>
      </header>

      <section className="dashboard-panel project-form-panel">
        <ProjectForm />
      </section>
    </div>
  );
}

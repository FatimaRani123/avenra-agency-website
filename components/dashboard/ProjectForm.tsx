"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowUpRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { projectSchema, type ProjectInput } from "@/lib/validations/project";
import type { ProjectStatus } from "@/types/project";
import { PROJECT_STATUSES, PROJECT_STATUS_META } from "@/types/project";

const visibleFields = [
  "name",
  "clientName",
  "clientEmail",
  "company",
  "description",
  "status",
  "progress",
  "budget",
  "startDate",
  "targetDate",
] as const;

type EditableProject = {
  id: string;
  name: string;
  clientName: string;
  clientEmail: string | null;
  company: string | null;
  description: string;
  status: ProjectStatus;
  progress: number;
  budget: string | null;
  startDate: string | null;
  targetDate: string | null;
  leadId: string | null;
};

type ProjectFormProps = {
  project?: EditableProject;
};

type SubmissionResult = {
  message?: string;
  project?: { id: string };
  fieldErrors?: Partial<Record<(typeof visibleFields)[number], string[] | undefined>>;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p className="field-error" id={id} role="alert">{message}</p> : null;
}

function getDefaultValues(project?: EditableProject): ProjectInput {
  return {
    name: project?.name ?? "",
    clientName: project?.clientName ?? "",
    clientEmail: project?.clientEmail ?? "",
    company: project?.company ?? "",
    description: project?.description ?? "",
    status: project?.status ?? "DISCOVERY",
    progress: project?.progress ?? 0,
    budget: project?.budget ?? "",
    startDate: project?.startDate ?? "",
    targetDate: project?.targetDate ?? "",
    leadId: project?.leadId ?? "",
  };
}

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const isEditing = Boolean(project);
  const cancelHref = project ? `/dashboard/projects/${project.id}` : "/dashboard/projects";
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: getDefaultValues(project),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  async function onSubmit(data: ProjectInput) {
    setServerError("");

    try {
      const response = await fetch(
        project ? `/api/admin/projects/${project.id}` : "/api/admin/projects",
        {
          method: project ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );
      const result = (await response.json().catch(() => ({}))) as SubmissionResult;

      if (!response.ok) {
        visibleFields.forEach((field) => {
          const message = result.fieldErrors?.[field]?.[0];
          if (message) setError(field, { type: "server", message });
        });
        setServerError(result.message ?? "The project could not be saved. Please try again.");
        return;
      }

      const projectId = result.project?.id ?? project?.id;

      if (!projectId) {
        setServerError("The project was saved, but its detail page could not be opened.");
        return;
      }

      router.push(`/dashboard/projects/${projectId}`);
      router.refresh();
    } catch {
      setServerError("We could not reach the server. Check your connection and try again.");
    }
  }

  return (
    <form className="project-form project-admin-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {serverError ? <p className="form-server-error" role="alert">{serverError}</p> : null}

      <section className="project-form-section" aria-labelledby="project-basics-heading">
        <div>
          <p className="section-eyebrow">THE FOUNDATION</p>
          <h2 id="project-basics-heading">Project basics</h2>
        </div>

        <div className="form-grid two-columns">
          <label htmlFor="project-name">
            Project name
            <input aria-describedby={errors.name ? "project-name-error" : undefined} aria-invalid={Boolean(errors.name)} id="project-name" placeholder="Northstar website refresh" {...register("name")} />
            <FieldError id="project-name-error" message={errors.name?.message} />
          </label>
          <label htmlFor="project-client-name">
            Client name
            <input aria-describedby={errors.clientName ? "project-client-name-error" : undefined} aria-invalid={Boolean(errors.clientName)} autoComplete="name" id="project-client-name" placeholder="Ayesha Khan" {...register("clientName")} />
            <FieldError id="project-client-name-error" message={errors.clientName?.message} />
          </label>
          <label htmlFor="project-client-email">
            Client email <span className="field-optional">Optional</span>
            <input aria-describedby={errors.clientEmail ? "project-client-email-error" : undefined} aria-invalid={Boolean(errors.clientEmail)} autoComplete="email" id="project-client-email" placeholder="ayesha@northstar.com" type="email" {...register("clientEmail")} />
            <FieldError id="project-client-email-error" message={errors.clientEmail?.message} />
          </label>
          <label htmlFor="project-company">
            Company <span className="field-optional">Optional</span>
            <input aria-describedby={errors.company ? "project-company-error" : undefined} aria-invalid={Boolean(errors.company)} autoComplete="organization" id="project-company" placeholder="Northstar Labs" {...register("company")} />
            <FieldError id="project-company-error" message={errors.company?.message} />
          </label>
        </div>

        <label htmlFor="project-description">
          Project brief
          <textarea aria-describedby={errors.description ? "project-description-error" : undefined} aria-invalid={Boolean(errors.description)} id="project-description" placeholder="What is being delivered, what does success look like, and what needs careful attention?" rows={7} {...register("description")} />
          <FieldError id="project-description-error" message={errors.description?.message} />
        </label>
      </section>

      <section className="project-form-section" aria-labelledby="project-delivery-heading">
        <div>
          <p className="section-eyebrow">DELIVERY TRACKING</p>
          <h2 id="project-delivery-heading">Plan the work</h2>
        </div>

        <div className="form-grid three-columns">
          <label htmlFor="project-status">
            Status
            <select aria-describedby={errors.status ? "project-status-error" : undefined} aria-invalid={Boolean(errors.status)} id="project-status" {...register("status")}>
              {PROJECT_STATUSES.map((status) => <option key={status} value={status}>{PROJECT_STATUS_META[status].label}</option>)}
            </select>
            <FieldError id="project-status-error" message={errors.status?.message} />
          </label>
          <label htmlFor="project-progress">
            Progress %
            <input aria-describedby={errors.progress ? "project-progress-error" : undefined} aria-invalid={Boolean(errors.progress)} id="project-progress" max="100" min="0" type="number" {...register("progress", { valueAsNumber: true })} />
            <FieldError id="project-progress-error" message={errors.progress?.message} />
          </label>
          <label htmlFor="project-budget">
            Project value <span className="field-optional">Optional</span>
            <input aria-describedby={errors.budget ? "project-budget-error" : undefined} aria-invalid={Boolean(errors.budget)} id="project-budget" placeholder="$5,000" {...register("budget")} />
            <FieldError id="project-budget-error" message={errors.budget?.message} />
          </label>
          <label htmlFor="project-start-date">
            Start date <span className="field-optional">Optional</span>
            <input aria-describedby={errors.startDate ? "project-start-date-error" : undefined} aria-invalid={Boolean(errors.startDate)} id="project-start-date" type="date" {...register("startDate")} />
            <FieldError id="project-start-date-error" message={errors.startDate?.message} />
          </label>
          <label htmlFor="project-target-date">
            Target date <span className="field-optional">Optional</span>
            <input aria-describedby={errors.targetDate ? "project-target-date-error" : undefined} aria-invalid={Boolean(errors.targetDate)} id="project-target-date" type="date" {...register("targetDate")} />
            <FieldError id="project-target-date-error" message={errors.targetDate?.message} />
          </label>
        </div>
      </section>

      <div className="project-form-actions">
        <Link className="project-cancel-link" href={cancelHref}><ArrowLeft aria-hidden="true" /> Cancel</Link>
        <button className="button button-lime" disabled={isSubmitting} type="submit">
          {isSubmitting ? <><LoaderCircle className="spin" aria-hidden="true" /> Saving project…</> : <>{isEditing ? "Save project" : "Create project"} <ArrowUpRight aria-hidden="true" /></>}
        </button>
      </div>
    </form>
  );
}

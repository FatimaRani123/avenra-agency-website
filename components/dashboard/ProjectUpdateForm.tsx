"use client";

import { LoaderCircle, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

type ProjectUpdateFormProps = {
  projectId: string;
};

type SubmissionResult = { message?: string };

export function ProjectUpdateForm({ projectId }: ProjectUpdateFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [progress, setProgress] = useState("");
  const [isClientVisible, setIsClientVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/admin/projects/${projectId}/updates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          progress: progress === "" ? undefined : Number(progress),
          isClientVisible,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as SubmissionResult;

      if (!response.ok) {
        setMessage(result.message ?? "The update could not be saved. Please try again.");
        return;
      }

      setTitle("");
      setBody("");
      setProgress("");
      setIsClientVisible(false);
      setMessage("Update added.");
      router.refresh();
    } catch {
      setMessage("We could not reach the server. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="project-update-form" noValidate onSubmit={submitUpdate}>
      <div className="project-update-heading">
        <div>
          <p className="section-eyebrow">PROJECT LOG</p>
          <h2>Add an update</h2>
        </div>
        <p>Give future-you—and your client—a concise record of what moved.</p>
      </div>

      <label htmlFor="project-update-title">
        Update title
        <input id="project-update-title" maxLength={160} onChange={(event) => setTitle(event.target.value)} placeholder="Strategy direction approved" required value={title} />
      </label>
      <label htmlFor="project-update-body">
        What changed?
        <textarea id="project-update-body" maxLength={3000} onChange={(event) => setBody(event.target.value)} placeholder="Summarise decisions, completed work, next steps, or blockers." required rows={5} value={body} />
      </label>
      <div className="project-update-meta">
        <label htmlFor="project-update-progress">
          New progress % <span className="field-optional">Optional</span>
          <input id="project-update-progress" max="100" min="0" onChange={(event) => setProgress(event.target.value)} type="number" value={progress} />
        </label>
        <label className="project-client-visible" htmlFor="project-update-visible">
          <input checked={isClientVisible} id="project-update-visible" onChange={(event) => setIsClientVisible(event.target.checked)} type="checkbox" />
          Ready to share with client
        </label>
      </div>

      <div className="project-update-actions">
        <p aria-live="polite" className={message === "Update added." ? "is-success" : ""}>{message}</p>
        <button className="dashboard-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? <><LoaderCircle className="spin" aria-hidden="true" /> Saving…</> : <><Plus aria-hidden="true" /> Add update</>}
        </button>
      </div>
    </form>
  );
}

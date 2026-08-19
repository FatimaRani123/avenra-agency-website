"use client";

import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProjectActionsProps = {
  projectId: string;
  projectName: string;
};

export function ProjectActions({ projectId, projectName }: ProjectActionsProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState("");

  async function deleteProject() {
    if (!window.confirm(`Delete “${projectName}”? This also removes its project updates and cannot be undone.`)) return;

    setIsDeleting(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/projects/${projectId}`, { method: "DELETE" });

      if (!response.ok) throw new Error("Deletion failed.");

      router.push("/dashboard/projects");
      router.refresh();
    } catch {
      setMessage("The project could not be deleted. Please try again.");
      setIsDeleting(false);
    }
  }

  return (
    <div className="project-danger-zone">
      <div>
        <p>Delete this project</p>
        <span>This permanently removes its timeline too.</span>
        {message ? <small role="alert">{message}</small> : null}
      </div>
      <button className="project-delete-button" disabled={isDeleting} onClick={deleteProject} type="button">
        {isDeleting ? <><LoaderCircle className="spin" aria-hidden="true" /> Deleting…</> : <><Trash2 aria-hidden="true" /> Delete</>}
      </button>
    </div>
  );
}

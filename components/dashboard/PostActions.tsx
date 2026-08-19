"use client";

import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type PostActionsProps = {
  postId: string;
  postTitle: string;
};

export function PostActions({ postId, postTitle }: PostActionsProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState("");

  async function deletePost() {
    if (!window.confirm(`Delete “${postTitle}”? This cannot be undone.`)) return;

    setIsDeleting(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/posts/${postId}`, { method: "DELETE" });

      if (!response.ok) throw new Error("Deletion failed.");

      router.push("/dashboard/insights");
      router.refresh();
    } catch {
      setMessage("The article could not be deleted. Please try again.");
      setIsDeleting(false);
    }
  }

  return (
    <div className="post-danger-zone">
      <div>
        <p>Delete this article</p>
        <span>This permanently removes its public URL too.</span>
        {message ? <small role="alert">{message}</small> : null}
      </div>
      <button className="post-delete-button" disabled={isDeleting} onClick={deletePost} type="button">
        {isDeleting ? <><LoaderCircle className="spin" aria-hidden="true" /> Deleting…</> : <><Trash2 aria-hidden="true" /> Delete</>}
      </button>
    </div>
  );
}

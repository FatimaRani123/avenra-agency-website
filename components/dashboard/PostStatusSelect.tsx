"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { PostStatus } from "@/types/post";
import { POST_STATUSES, POST_STATUS_META } from "@/types/post";

type PostStatusSelectProps = {
  initialStatus: PostStatus;
  postId: string;
};

export function PostStatusSelect({ initialStatus, postId }: PostStatusSelectProps) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function updateStatus(nextStatus: PostStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    setMessage("");

    startTransition(async () => {
      try {
        const response = await fetch(`/api/admin/posts/${postId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        });

        if (!response.ok) throw new Error("Status update failed.");

        setMessage("Saved");
        router.refresh();
      } catch {
        setStatus(previousStatus);
        setMessage("Could not save. Try again.");
      }
    });
  }

  return (
    <div className="post-status-control">
      <label className="sr-only" htmlFor={`post-status-${postId}`}>Update article status</label>
      <select disabled={isPending} id={`post-status-${postId}`} onChange={(event) => updateStatus(event.target.value as PostStatus)} value={status}>
        {POST_STATUSES.map((option) => <option key={option} value={option}>{POST_STATUS_META[option].label}</option>)}
      </select>
      <span aria-live="polite" className="post-status-message">{isPending ? "Saving…" : message}</span>
    </div>
  );
}

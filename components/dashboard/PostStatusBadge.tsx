import type { PostStatus } from "@/types/post";
import { POST_STATUS_META } from "@/types/post";

export function PostStatusBadge({ status }: { status: PostStatus }) {
  const meta = POST_STATUS_META[status];

  return <span className={`post-status-badge post-status-${meta.tone}`}>{meta.label}</span>;
}

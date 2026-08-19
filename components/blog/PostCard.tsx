import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PostArt } from "@/components/blog/PostArt";
import { getReadingTime } from "@/lib/posts";
import type { PostCoverTheme } from "@/types/post";

type PostCardProps = {
  post: {
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    coverTheme: PostCoverTheme;
    content: string;
    publishedAt: Date | null;
    featured?: boolean;
  };
  number?: number;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function PostCard({ post, number }: PostCardProps) {
  const readTime = getReadingTime(post.content);

  return (
    <article className={`post-card post-card-cms${post.featured ? " is-featured" : ""}`}>
      <PostArt number={number} theme={post.coverTheme} />
      <div className="post-meta"><span>{post.category}</span><span>{post.publishedAt ? dateFormatter.format(post.publishedAt) : "Coming soon"} · {readTime} min read</span></div>
      <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
      <p>{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`}>Read the point of view <ArrowUpRight aria-hidden="true" /></Link>
    </article>
  );
}

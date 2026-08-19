import type { Metadata } from "next";
import { BookOpenText, Clock3, ExternalLink, FilePenLine, Plus } from "lucide-react";
import Link from "next/link";

import { PostStatusBadge } from "@/components/dashboard/PostStatusBadge";
import { PostStatusSelect } from "@/components/dashboard/PostStatusSelect";
import { getPosts, getReadingTime } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Content studio",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default async function InsightsDashboardPage() {
  const posts = await getPosts();
  const publishedCount = posts.filter((post) => post.status === "PUBLISHED").length;
  const draftCount = posts.length - publishedCount;

  return (
    <div className="dashboard-content content-dashboard">
      <header className="dashboard-header content-dashboard-header">
        <div>
          <p className="section-eyebrow">STEP 10 — CONTENT STUDIO</p>
          <h1>Make your expertise easy to find.</h1>
          <p>Write, refine, and publish Avenra&apos;s points of view without leaving your agency workspace.</p>
        </div>
        <Link className="dashboard-button content-create-button" href="/dashboard/insights/new"><Plus aria-hidden="true" /> New article</Link>
      </header>

      <div className="content-stat-grid" aria-label="Content overview">
        <div><BookOpenText aria-hidden="true" /><p>Published</p><strong>{publishedCount}</strong></div>
        <div><FilePenLine aria-hidden="true" /><p>Drafts</p><strong>{draftCount}</strong></div>
        <div><Clock3 aria-hidden="true" /><p>Total articles</p><strong>{posts.length}</strong></div>
      </div>

      {posts.length === 0 ? (
        <section className="dashboard-empty content-empty-state">
          <BookOpenText aria-hidden="true" />
          <h2>Your content studio is ready.</h2>
          <p>Create your first article, save it as a draft, and publish it whenever the story is clear.</p>
          <Link className="dashboard-button" href="/dashboard/insights/new"><Plus aria-hidden="true" /> Write first article</Link>
        </section>
      ) : (
        <section className="dashboard-panel" aria-labelledby="article-list-heading">
          <div className="dashboard-panel-header">
            <div>
              <p className="section-eyebrow">EDITORIAL LIBRARY</p>
              <h2 id="article-list-heading">Articles</h2>
            </div>
            <p>{posts.length} {posts.length === 1 ? "article" : "articles"}</p>
          </div>

          <div className="content-list" role="list">
            {posts.map((post) => (
              <article className="content-list-item" key={post.id} role="listitem">
                <div className={`content-list-art post-${post.coverTheme.toLowerCase()}`} aria-hidden="true"><span>{post.category.slice(0, 2).toUpperCase()}</span><i /></div>
                <div className="content-list-main">
                  <div><PostStatusBadge status={post.status} />{post.featured ? <span className="content-featured-label">Featured</span> : null}</div>
                  <h3><Link href={`/dashboard/insights/${post.id}/edit`}>{post.title}</Link></h3>
                  <p>{post.category} · {getReadingTime(post.content)} min read · {post.status === "PUBLISHED" && post.publishedAt ? dateFormatter.format(post.publishedAt) : `Updated ${dateFormatter.format(post.updatedAt)}`}</p>
                </div>
                <PostStatusSelect initialStatus={post.status} postId={post.id} />
                <div className="content-list-links">
                  <Link href={`/dashboard/insights/${post.id}/edit`}>Edit</Link>
                  {post.status === "PUBLISHED" ? <Link aria-label={`View ${post.title} publicly`} href={`/blog/${post.slug}`} target="_blank"><ExternalLink aria-hidden="true" /></Link> : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

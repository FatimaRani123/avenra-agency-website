import type { Metadata } from "next";
import Link from "next/link";

import { PostCard } from "@/components/blog/PostCard";
import { PageHero } from "@/components/ui/PageHero";
import { getPublishedCategories, getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Insights",
  description: "Useful points of view on brand, digital experience, and the decisions that help ambitious teams grow.",
};

export const dynamic = "force-dynamic";

type BlogPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const [categories, params] = await Promise.all([getPublishedCategories(), searchParams]);
  const requestedCategory = typeof params.category === "string" ? params.category : undefined;
  const category = requestedCategory && categories.includes(requestedCategory) ? requestedCategory : undefined;
  const posts = await getPublishedPosts(category);

  return (
    <>
      <PageHero
        accent="of view."
        description="Notes on brand, digital experience, and the decisions that make growth feel less mysterious."
        eyebrow="From the studio"
        title="Useful points"
      />

      <section className="page-section cms-blog-page" id="content">
        {categories.length > 0 ? (
          <nav className="post-filter post-filter-links" aria-label="Post categories">
            <Link className={!category ? "is-active" : ""} href="/blog">All views</Link>
            {categories.map((item) => <Link className={category === item ? "is-active" : ""} href={`/blog?category=${encodeURIComponent(item)}`} key={item}>{item}</Link>)}
          </nav>
        ) : null}

        {posts.length === 0 ? (
          <div className="cms-public-empty">
            <p className="eyebrow"><span /> From the studio</p>
            <h2>{category ? `No ${category} articles yet.` : "Fresh points of view are on their way."}</h2>
            <p>Check back soon for clear, practical notes from Avenra.</p>
          </div>
        ) : (
          <div className="post-grid">
            {posts.map((post, index) => <PostCard key={post.id} number={index + 1} post={post} />)}
          </div>
        )}
      </section>

      <section className="newsletter-band">
        <p className="eyebrow"><span /> Occasional useful signals</p>
        <h2>Notes for teams who are <em>building what&apos;s next.</em></h2>
        <a href="mailto:hello@avenra.studio?subject=Newsletter%20interest">Request the next note</a>
      </section>
    </>
  );
}

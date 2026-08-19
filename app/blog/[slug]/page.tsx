import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleContent } from "@/components/blog/ArticleContent";
import { PostArt } from "@/components/blog/PostArt";
import { getPublishedPostBySlug, getReadingTime } from "@/lib/posts";

export const dynamic = "force-dynamic";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) notFound();

  const readTime = getReadingTime(post.content);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: { "@type": "Organization", name: post.authorName },
    publisher: { "@type": "Organization", name: "Avenra" },
    mainEntityOfPage: `/blog/${post.slug}`,
  };

  return (
    <article className="article-shell">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} type="application/ld+json" />
      <Link className="article-back-link" href="/blog"><ArrowLeft aria-hidden="true" /> All insights</Link>

      <header className="article-header">
        <div>
          <p className="eyebrow"><span /> {post.category}</p>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-byline">
            <span>By {post.authorName}</span>
            <span>{post.publishedAt ? dateFormatter.format(post.publishedAt) : "Published soon"}</span>
            <span><Clock3 aria-hidden="true" /> {readTime} min read</span>
          </div>
        </div>
        <PostArt theme={post.coverTheme} />
      </header>

      <ArticleContent content={post.content} />

      <footer className="article-footer">
        <p>Clarity, designed to move.</p>
        <Link href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link>
      </footer>
    </article>
  );
}

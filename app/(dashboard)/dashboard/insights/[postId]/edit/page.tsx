import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostActions } from "@/components/dashboard/PostActions";
import { PostForm } from "@/components/dashboard/PostForm";
import { getPost } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Edit article",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type EditArticlePageProps = {
  params: Promise<{ postId: string }>;
};

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const { postId } = await params;
  const post = await getPost(postId);

  if (!post) notFound();

  return (
    <div className="dashboard-content content-editor-page">
      <header className="dashboard-header content-editor-header">
        <div>
          <p className="section-eyebrow">ARTICLE EDITOR</p>
          <h1>Keep the point of view sharp.</h1>
          <p>Refine the article, choose its publishing state, and make its public page work harder for your agency.</p>
        </div>
      </header>
      <section className="dashboard-panel content-form-panel">
        <PostForm
          post={{
            id: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            category: post.category,
            coverTheme: post.coverTheme,
            featured: post.featured,
            status: post.status,
            authorName: post.authorName,
            seoTitle: post.seoTitle,
            seoDescription: post.seoDescription,
          }}
        />
      </section>
      <div className="content-danger-wrap"><PostActions postId={post.id} postTitle={post.title} /></div>
    </div>
  );
}

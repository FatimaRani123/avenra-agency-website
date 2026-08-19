"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowUpRight, ExternalLink, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { postSchema, type PostInput } from "@/lib/validations/post";
import type { PostCoverTheme, PostStatus } from "@/types/post";
import { POST_COVER_THEMES, POST_COVER_THEME_META, POST_STATUSES, POST_STATUS_META } from "@/types/post";

const visibleFields = [
  "title",
  "slug",
  "category",
  "excerpt",
  "content",
  "coverTheme",
  "status",
  "authorName",
  "seoTitle",
  "seoDescription",
] as const;

type EditablePost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverTheme: PostCoverTheme;
  featured: boolean;
  status: PostStatus;
  authorName: string;
  seoTitle: string | null;
  seoDescription: string | null;
};

type PostFormProps = {
  post?: EditablePost;
};

type SubmissionResult = {
  message?: string;
  post?: { id: string };
  fieldErrors?: Partial<Record<(typeof visibleFields)[number], string[] | undefined>>;
};

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p className="field-error" id={id} role="alert">{message}</p> : null;
}

function getDefaultValues(post?: EditablePost): PostInput {
  return {
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    category: post?.category ?? "Perspective",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverTheme: post?.coverTheme ?? "LIME",
    featured: post?.featured ?? false,
    status: post?.status ?? "DRAFT",
    authorName: post?.authorName ?? "Avenra",
    seoTitle: post?.seoTitle ?? "",
    seoDescription: post?.seoDescription ?? "",
  };
}

export function PostForm({ post }: PostFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [slugEdited, setSlugEdited] = useState(Boolean(post));
  const isEditing = Boolean(post);
  const cancelHref = "/dashboard/insights";
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PostInput>({
    resolver: zodResolver(postSchema),
    defaultValues: getDefaultValues(post),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const titleField = register("title");
  const slugField = register("slug");

  async function onSubmit(data: PostInput) {
    setServerError("");

    try {
      const response = await fetch(post ? `/api/admin/posts/${post.id}` : "/api/admin/posts", {
        method: post ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => ({}))) as SubmissionResult;

      if (!response.ok) {
        visibleFields.forEach((field) => {
          const message = result.fieldErrors?.[field]?.[0];
          if (message) setError(field, { type: "server", message });
        });
        setServerError(result.message ?? "The article could not be saved. Please try again.");
        return;
      }

      const postId = result.post?.id ?? post?.id;

      if (!postId) {
        setServerError("The article was saved, but the editor could not be opened.");
        return;
      }

      router.push(`/dashboard/insights/${postId}/edit`);
      router.refresh();
    } catch {
      setServerError("We could not reach the server. Check your connection and try again.");
    }
  }

  return (
    <form className="project-form post-admin-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {serverError ? <p className="form-server-error" role="alert">{serverError}</p> : null}

      <section className="post-form-section" aria-labelledby="post-story-heading">
        <div>
          <p className="section-eyebrow">THE ARTICLE</p>
          <h2 id="post-story-heading">The point of view</h2>
        </div>

        <label htmlFor="post-title">
          Article title
          <input
            aria-describedby={errors.title ? "post-title-error" : undefined}
            aria-invalid={Boolean(errors.title)}
            id="post-title"
            placeholder="Why a clearer offer beats a louder website"
            {...titleField}
            onChange={(event) => {
              titleField.onChange(event);
              if (!slugEdited) setValue("slug", toSlug(event.target.value), { shouldDirty: true, shouldValidate: false });
            }}
          />
          <FieldError id="post-title-error" message={errors.title?.message} />
        </label>

        <div className="form-grid two-columns">
          <label htmlFor="post-slug">
            URL slug
            <input
              aria-describedby={errors.slug ? "post-slug-error" : undefined}
              aria-invalid={Boolean(errors.slug)}
              id="post-slug"
              placeholder="clearer-offer-better-website"
              {...slugField}
              onChange={(event) => {
                setSlugEdited(true);
                slugField.onChange(event);
              }}
            />
            <FieldError id="post-slug-error" message={errors.slug?.message} />
          </label>
          <label htmlFor="post-category">
            Category
            <input aria-describedby={errors.category ? "post-category-error" : undefined} aria-invalid={Boolean(errors.category)} id="post-category" placeholder="Perspective" {...register("category")} />
            <FieldError id="post-category-error" message={errors.category?.message} />
          </label>
        </div>

        <label htmlFor="post-excerpt">
          Excerpt
          <textarea aria-describedby={errors.excerpt ? "post-excerpt-error" : undefined} aria-invalid={Boolean(errors.excerpt)} id="post-excerpt" placeholder="A short, clear promise that tells readers why this article is worth their attention." rows={3} {...register("excerpt")} />
          <FieldError id="post-excerpt-error" message={errors.excerpt?.message} />
        </label>

        <label htmlFor="post-content">
          Article content
          <textarea aria-describedby={errors.content ? "post-content-error" : undefined} aria-invalid={Boolean(errors.content)} id="post-content" placeholder={"Use blank lines to separate paragraphs.\n\n## Optional section heading\n\n- Use hyphens for a short list\n- Keep every point useful"} rows={18} {...register("content")} />
          <span className="post-content-hint">Formatting supported: blank-line paragraphs, <code>##</code> section headings,
          <code>&gt;</code> quotations, and <code>-</code> lists.</span>
          <FieldError id="post-content-error" message={errors.content?.message} />
        </label>
      </section>

      <section className="post-form-section" aria-labelledby="post-publishing-heading">
        <div>
          <p className="section-eyebrow">PUBLISHING</p>
          <h2 id="post-publishing-heading">Package the story</h2>
        </div>

        <div className="form-grid three-columns">
          <label htmlFor="post-status">
            Status
            <select aria-describedby={errors.status ? "post-status-error" : undefined} aria-invalid={Boolean(errors.status)} id="post-status" {...register("status")}>
              {POST_STATUSES.map((status) => <option key={status} value={status}>{POST_STATUS_META[status].label}</option>)}
            </select>
            <FieldError id="post-status-error" message={errors.status?.message} />
          </label>
          <label htmlFor="post-cover-theme">
            Cover theme
            <select aria-describedby={errors.coverTheme ? "post-cover-theme-error" : undefined} aria-invalid={Boolean(errors.coverTheme)} id="post-cover-theme" {...register("coverTheme")}>
              {POST_COVER_THEMES.map((theme) => <option key={theme} value={theme}>{POST_COVER_THEME_META[theme].label}</option>)}
            </select>
            <FieldError id="post-cover-theme-error" message={errors.coverTheme?.message} />
          </label>
          <label htmlFor="post-author">
            Author
            <input aria-describedby={errors.authorName ? "post-author-error" : undefined} aria-invalid={Boolean(errors.authorName)} id="post-author" placeholder="Avenra" {...register("authorName")} />
            <FieldError id="post-author-error" message={errors.authorName?.message} />
          </label>
        </div>

        <label className="post-featured-toggle" htmlFor="post-featured">
          <input id="post-featured" type="checkbox" {...register("featured")} />
          <span><strong>Feature this article</strong> Place it before the other published posts on the public blog.</span>
        </label>
      </section>

      <section className="post-form-section" aria-labelledby="post-seo-heading">
        <div>
          <p className="section-eyebrow">SEARCH PREVIEW</p>
          <h2 id="post-seo-heading">SEO details <span className="field-optional">Optional</span></h2>
        </div>

        <label htmlFor="post-seo-title">
          SEO title
          <input aria-describedby={errors.seoTitle ? "post-seo-title-error" : undefined} aria-invalid={Boolean(errors.seoTitle)} id="post-seo-title" placeholder="Falls back to the article title" {...register("seoTitle")} />
          <FieldError id="post-seo-title-error" message={errors.seoTitle?.message} />
        </label>
        <label htmlFor="post-seo-description">
          SEO description
          <textarea aria-describedby={errors.seoDescription ? "post-seo-description-error" : undefined} aria-invalid={Boolean(errors.seoDescription)} id="post-seo-description" placeholder="Falls back to the article excerpt" rows={3} {...register("seoDescription")} />
          <FieldError id="post-seo-description-error" message={errors.seoDescription?.message} />
        </label>
      </section>

      <div className="post-form-actions">
        <Link className="project-cancel-link" href={cancelHref}><ArrowLeft aria-hidden="true" /> Back to articles</Link>
        <div>
          {post?.status === "PUBLISHED" ? <Link className="post-public-link" href={`/blog/${post.slug}`} target="_blank">View public article <ExternalLink aria-hidden="true" /></Link> : null}
          <button className="button button-lime" disabled={isSubmitting} type="submit">
            {isSubmitting ? <><LoaderCircle className="spin" aria-hidden="true" /> Saving article…</> : <>{isEditing ? "Save article" : "Create article"} <ArrowUpRight aria-hidden="true" /></>}
          </button>
        </div>
      </div>
    </form>
  );
}

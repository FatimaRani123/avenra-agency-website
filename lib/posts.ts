import "server-only";

import { prisma } from "@/lib/prisma";
import type { PostInput } from "@/lib/validations/post";

const postListSelect = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  category: true,
  coverTheme: true,
  featured: true,
  status: true,
  authorName: true,
  publishedAt: true,
  updatedAt: true,
  content: true,
} as const;

function postData(input: PostInput) {
  return {
    title: input.title,
    slug: input.slug,
    category: input.category,
    excerpt: input.excerpt,
    content: input.content,
    coverTheme: input.coverTheme,
    featured: input.featured,
    status: input.status,
    authorName: input.authorName,
    seoTitle: input.seoTitle || null,
    seoDescription: input.seoDescription || null,
  };
}

export function getReadingTime(content: string) {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

export async function getPosts() {
  return prisma.post.findMany({
    select: postListSelect,
    orderBy: [{ status: "asc" }, { publishedAt: "desc" }, { updatedAt: "desc" }],
  });
}

export async function getPost(id: string) {
  return prisma.post.findUnique({ where: { id } });
}

export async function getPublishedPosts(category?: string) {
  return prisma.post.findMany({
    where: {
      status: "PUBLISHED",
      ...(category ? { category } : {}),
    },
    select: postListSelect,
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
  });
}

export async function getPublishedCategories() {
  const rows = await prisma.post.findMany({
    where: { status: "PUBLISHED" },
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });

  return rows.map((row) => row.category);
}

export async function getPublishedPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export async function createPost(input: PostInput) {
  return prisma.post.create({
    data: {
      ...postData(input),
      publishedAt: input.status === "PUBLISHED" ? new Date() : null,
    },
  });
}

export async function updatePost(id: string, input: PostInput) {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { publishedAt: true },
  });

  if (!existing) return null;

  return prisma.post.update({
    where: { id },
    data: {
      ...postData(input),
      publishedAt: input.status === "PUBLISHED" ? existing.publishedAt ?? new Date() : null,
    },
  });
}

export async function updatePostStatus(id: string, status: PostInput["status"]) {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { publishedAt: true },
  });

  if (!existing) return null;

  return prisma.post.update({
    where: { id },
    data: {
      status,
      publishedAt: status === "PUBLISHED" ? existing.publishedAt ?? new Date() : null,
    },
  });
}

export async function deletePost(id: string) {
  return prisma.post.delete({ where: { id } });
}

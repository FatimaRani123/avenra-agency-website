import { z } from "zod";

import { POST_COVER_THEMES, POST_STATUSES } from "@/types/post";

export const postSchema = z.object({
  title: z.string().trim().min(10, "Use at least 10 characters for the title.").max(180),
  slug: z.string().trim().min(3, "Use at least 3 characters for the URL slug.").max(200).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only."),
  category: z.string().trim().min(2, "Add a category.").max(80),
  excerpt: z.string().trim().min(30, "Write a more useful excerpt (at least 30 characters).").max(420),
  content: z.string().trim().min(120, "Write at least 120 characters of article content.").max(30000),
  coverTheme: z.enum(POST_COVER_THEMES),
  featured: z.boolean(),
  status: z.enum(POST_STATUSES),
  authorName: z.string().trim().min(2, "Add an author name.").max(80),
  seoTitle: z.string().trim().max(60, "Keep the SEO title under 60 characters.").optional(),
  seoDescription: z.string().trim().max(160, "Keep the SEO description under 160 characters.").optional(),
});

export const postStatusSchema = z.object({
  status: z.enum(POST_STATUSES),
}).strict();

export type PostInput = z.infer<typeof postSchema>;

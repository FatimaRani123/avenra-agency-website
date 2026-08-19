export const POST_STATUSES = ["DRAFT", "PUBLISHED"] as const;
export type PostStatus = (typeof POST_STATUSES)[number];

export const POST_STATUS_META: Record<PostStatus, { label: string; tone: string }> = {
  DRAFT: { label: "Draft", tone: "draft" },
  PUBLISHED: { label: "Published", tone: "published" },
};

export const POST_COVER_THEMES = ["LIME", "BLUE", "CORAL", "INK"] as const;
export type PostCoverTheme = (typeof POST_COVER_THEMES)[number];

export const POST_COVER_THEME_META: Record<PostCoverTheme, { label: string; tone: string }> = {
  LIME: { label: "Lime", tone: "lime" },
  BLUE: { label: "Blue", tone: "blue" },
  CORAL: { label: "Coral", tone: "coral" },
  INK: { label: "Ink", tone: "ink" },
};

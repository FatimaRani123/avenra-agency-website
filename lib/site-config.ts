export const siteConfig = {
  name: "Avenra",
  description: "Avenra builds magnetic brands and digital experiences for ambitious teams.",
  locale: "en_GB",
  email: "hello@avenra.studio",
} as const;

export function getSiteUrl() {
  const rawUrl = process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000";

  try {
    return new URL(rawUrl);
  } catch {
    return new URL("http://localhost:3000");
  }
}

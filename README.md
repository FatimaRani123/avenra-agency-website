# Avenra Step 11 — Production Readiness Patch

This patch is designed for your current `Post`-based CMS from Step 10. It adds the missing production routes without replacing your working dashboard, contact form, projects, Prisma schema, or blog source.

## What this fixes

- `/robots.txt` returns real crawler guidance instead of a 404.
- `/sitemap.xml` lists public pages and every published post.
- `/manifest.webmanifest` supplies browser and install metadata.
- A friendly 404 and runtime-error page replace the generic Next.js fallback.
- Layout metadata adds canonical URLs, Open Graph defaults, and `ProfessionalService` JSON-LD.
- `next.config.ts` adds safe response headers and removes the local Turbopack root warning.

## Copy these files into your existing project

Copy the folders and files below into the root of `agency-website`. Allow VS Code to replace files when asked.

```text
app/
lib/
next.config.ts
```

Do not copy `node_modules`, `.next`, `.env`, `prisma`, or your existing `app/blog` / `app/(dashboard)` folders.

## Test locally

1. Stop the existing development server with `Ctrl + C` in its terminal.
2. Run `npm run lint`.
3. Start one server only: `npm run dev`.
4. Open each route:

```text
http://localhost:3000/robots.txt
http://localhost:3000/sitemap.xml
http://localhost:3000/manifest.webmanifest
http://localhost:3000/this-page-does-not-exist
```

Your sitemap should include a published post such as `/blog/clear-brand-strategy-better-websites`; it must not include dashboard or API routes.

## Before Vercel deployment

Set `NEXT_PUBLIC_APP_URL` in Vercel to your final HTTPS domain. Do not use `localhost` in production.

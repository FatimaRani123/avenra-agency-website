Avenra — Full-Stack Agency Platform

A polished, production-minded agency website and operations platform built with Next.js. It combines a public marketing site with a protected admin workspace for leads, client projects, and CMS-managed insights.

Live demo: Add your Vercel URL here after deployment — https://avenra-agency-website.vercel.app/

Highlights

Responsive public agency website with modern motion, accessible navigation, and conversion-focused sections.

Validated contact form that stores leads in PostgreSQL and can send notification emails.

Protected Clerk authentication and role-restricted admin dashboard.

Lead management workflow with searchable records and status updates.

Client project workspace for project progress, delivery phases, and internal/client-visible updates.

Insights CMS for writing drafts, publishing articles, setting SEO metadata, and featuring posts.

Public blog generated automatically from published CMS content.

Production SEO support: canonical metadata, JSON-LD, robots.txt, dynamic sitemap, and web manifest.

Security-minded configuration: rate limiting, validation, protected APIs, and response headers.

Tech Stack

Frontend

Next.js 16 — App Router, server components, route handlers, metadata routes

React 19

TypeScript

Tailwind CSS

shadcn/ui and Base UI

Framer Motion — interface animations

Lucide React — icons

Backend and Data

Next.js Route Handlers — API endpoints

PostgreSQL hosted on Neon

Prisma ORM — schema, migrations, and type-safe database access

Zod — server and client input validation

React Hook Form — form state and validation integration

Services and Deployment

Clerk — authentication and protected admin access

Resend — contact-form notification emails

Vercel — production deployment and hosting

Core Features

Area

What it does

Public website

Home, Work, Services, About, Contact, and Insights pages

Contact system

Validates enquiries, stores leads, rate-limits requests, and notifies the agency

Admin dashboard

Protected workspace for leads, projects, and content

Client projects

Tracks project phase, progress, budget, timeline, and delivery updates

Content Studio

Creates, edits, drafts, publishes, and features SEO-ready articles

Public blog

Lists published articles and renders individual dynamic post pages

SEO

Canonical metadata, Open Graph defaults, JSON-LD, robots.txt, sitemap, and manifest

Security

Admin authorization, protected API routes, validation, rate limiting, and safe headers

Project Structure

app/
  (dashboard)/             # Protected admin pages
  api/                     # Contact, lead, project, and CMS API routes
  blog/                    # Public blog list and dynamic post pages
  robots.ts                # Search crawler rules
  sitemap.ts               # Dynamic public sitemap
  manifest.ts              # Web app metadata
components/
  dashboard/               # Admin dashboard UI and forms
  blog/                    # Public post cards and article content
  layout/                  # Navbar, footer, and site chrome
  sections/                # Public website sections
lib/
  security/                # Admin authorization and rate limiting
  validations/             # Zod validation schemas
  posts.ts                 # CMS database operations
  prisma.ts                # Prisma client setup
prisma/
  schema.prisma            # Database schema and enums

Local Setup

1. Clone and install

git clone https://github.com/YOUR-USERNAME/avenra-agency-website.git
cd avenra-agency-website
npm install

2. Create your environment file

Create a .env file in the project root. Never commit it to GitHub.

DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_replace_me"
CLERK_SECRET_KEY="sk_test_replace_me"
ADMIN_USER_IDS="user_replace_me"

RESEND_API_KEY="re_replace_me"
RESEND_FROM_EMAIL="Avenra <hello@yourdomain.com>"
CONTACT_NOTIFICATION_TO="your-email@example.com"

NEXT_PUBLIC_APP_URL="http://localhost:3000"

3. Generate the Prisma client and run migrations

npx prisma generate
npx prisma migrate dev

4. Start development

npm run dev

Open http://localhost:3000.

Quality Checks

npm run lint
npm run build

To inspect local database records:

npx prisma studio

Environment Variables

Variable

Purpose

DATABASE_URL

PostgreSQL / Neon connection string

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

Clerk public key

CLERK_SECRET_KEY

Clerk server key

ADMIN_USER_IDS

Comma-separated Clerk user IDs allowed into /dashboard

RESEND_API_KEY

Resend email API key

RESEND_FROM_EMAIL

Verified Resend sender address

CONTACT_NOTIFICATION_TO

Email address that receives new leads

NEXT_PUBLIC_APP_URL

Local or deployed public URL used by SEO and email links

Deployment

The application is designed for deployment on Vercel.

Push this repository to GitHub.

Import the repository into Vercel.

Add every environment variable from .env in Vercel → Project Settings → Environment Variables.

Set NEXT_PUBLIC_APP_URL to the final HTTPS Vercel or custom-domain URL.

Deploy and test /contact, /dashboard, /blog, /robots.txt, and /sitemap.xml.

Author

Built by Fatima Rani as a full-stack React and Next.js portfolio project.

If you found this project useful, feel free to star the repository.
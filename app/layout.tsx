import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { SiteChrome } from "@/components/layout/SiteChrome";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

import "./globals.css";
import "./globals.step11.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Avenra — Growth Agency",
    template: "%s — Avenra",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["growth agency", "brand strategy", "web design", "digital experience", "Next.js agency website"],
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: "Avenra — Growth Agency",
    description: siteConfig.description,
    url: "/",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = getSiteUrl();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl.origin,
    email: siteConfig.email,
    areaServed: "Worldwide",
  };

  return (
    <html lang="en">
      <body className={geist.variable}>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
          type="application/ld+json"
        />
        <ClerkProvider>
          <SiteChrome>{children}</SiteChrome>
        </ClerkProvider>
      </body>
    </html>
  );
}

"use client";

import { UserButton } from "@clerk/nextjs";
import { BookOpenText, BriefcaseBusiness, ClipboardList, ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandMark } from "@/components/BrandMark";

export function DashboardSidebar() {
  const pathname = usePathname();
  const isProjectRoute = pathname.startsWith("/dashboard/projects");
  const isContentRoute = pathname.startsWith("/dashboard/insights");

  return (
    <aside className="dashboard-sidebar">
      <Link className="dashboard-brand" href="/dashboard" aria-label="Avenra dashboard home">
        <BrandMark />
        <span>AVENRA</span>
      </Link>

      <p className="dashboard-kicker">Agency workspace</p>

      <nav className="dashboard-nav" aria-label="Dashboard navigation">
        <Link className={pathname === "/dashboard" ? "is-active" : ""} href="/dashboard">
          <ClipboardList aria-hidden="true" />
          Project leads
        </Link>
        <Link className={isProjectRoute ? "is-active" : ""} href="/dashboard/projects">
          <BriefcaseBusiness aria-hidden="true" />
          Projects
        </Link>
        <Link className={isContentRoute ? "is-active" : ""} href="/dashboard/insights">
          <BookOpenText aria-hidden="true" />
          Content studio
        </Link>
      </nav>

      <Link className="dashboard-site-link" href="/" rel="noreferrer" target="_blank">
        View public site <ExternalLink aria-hidden="true" />
      </Link>

      <div className="dashboard-user">
        <UserButton />
        <span>Admin account</span>
      </div>
    </aside>
  );
}

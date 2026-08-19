import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { requireAdminPage } from "@/lib/security/admin";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await requireAdminPage();

  return (
    <div className="dashboard-shell">
      <DashboardSidebar />
      <main className="admin-dashboard-main">{children}</main>
    </div>
  );
}

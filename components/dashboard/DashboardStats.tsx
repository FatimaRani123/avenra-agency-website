import { ArrowUpRight, BadgeCheck, Inbox } from "lucide-react";

type DashboardStatsProps = {
  stats: {
    total: number;
    new: number;
    qualified: number;
  };
};

export function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    { label: "All enquiries", value: stats.total, icon: Inbox, tone: "cream" },
    { label: "Needs a reply", value: stats.new, icon: ArrowUpRight, tone: "lime" },
    { label: "Qualified", value: stats.qualified, icon: BadgeCheck, tone: "navy" },
  ];

  return (
    <div className="dashboard-stats">
      {cards.map(({ icon: Icon, label, tone, value }) => (
        <article className={`dashboard-stat stat-${tone}`} key={label}>
          <Icon aria-hidden="true" />
          <p>{label}</p>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
}

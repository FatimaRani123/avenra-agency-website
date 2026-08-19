"use client";

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="dashboard-error" role="alert">
      <p className="section-eyebrow">DASHBOARD UNAVAILABLE</p>
      <h1>We could not load the lead inbox.</h1>
      <p>Check that your database connection is configured, then try again.</p>
      <button className="dashboard-button" type="button" onClick={reset}>Try again</button>
    </div>
  );
}

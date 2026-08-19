export default function DashboardLoading() {
  return (
    <div className="dashboard-content" aria-busy="true" aria-label="Loading lead dashboard">
      <div className="dashboard-loading-line wide" />
      <div className="dashboard-loading-line" />
      <div className="dashboard-loading-grid">
        <div />
        <div />
        <div />
      </div>
      <div className="dashboard-loading-panel" />
    </div>
  );
}

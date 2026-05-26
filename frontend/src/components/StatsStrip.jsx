function StatsStrip({ stats }) {
  const statusCounts = stats?.statusCounts || {};
  const priorityCounts = stats?.priorityCounts || {};

  return (
    <section className="stats-strip">
      <div className="stat-box">
        <span>Open</span>
        <strong>{statusCounts.open || 0}</strong>
      </div>
      <div className="stat-box">
        <span>In Progress</span>
        <strong>{statusCounts.in_progress || 0}</strong>
      </div>
      <div className="stat-box">
        <span>Resolved</span>
        <strong>{statusCounts.resolved || 0}</strong>
      </div>
      <div className="stat-box">
        <span>Closed</span>
        <strong>{statusCounts.closed || 0}</strong>
      </div>
      <div className="stat-box warning">
        <span>Breached Open</span>
        <strong>{stats?.breachedOpenTickets || 0}</strong>
      </div>
      <div className="stat-box">
        <span>Urgent</span>
        <strong>{priorityCounts.urgent || 0}</strong>
      </div>
    </section>
  );
}

export default StatsStrip;

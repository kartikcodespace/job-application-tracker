
import { useMemo } from "react";
import { useJobs } from "../context/JobContext";
import "../App.css";

function Analytics() {
  const { jobs: applications, loading, error } = useJobs();

  const total = applications.length;

  const statuses = [
    { label: "Applied", color: "#e5a52e", icon: "↗" },
    { label: "Interview", color: "#4388e8", icon: "◎" },
    { label: "Selected", color: "#16a36a", icon: "✓" },
    { label: "Rejected", color: "#e35d68", icon: "×" },
  ];

  const statusData = statuses.map((status) => ({
    ...status,
    count: applications.filter(
      (job) => job.status === status.label
    ).length,
  }));

  const interviewCount = statusData.find(
    (item) => item.label === "Interview"
  ).count;

  const selectedCount = statusData.find(
    (item) => item.label === "Selected"
  ).count;

  const rejectedCount = statusData.find(
    (item) => item.label === "Rejected"
  ).count;

  const interviewRate = total
    ? ((interviewCount / total) * 100).toFixed(1)
    : "0.0";

  const selectionRate = total
    ? ((selectedCount / total) * 100).toFixed(1)
    : "0.0";

  // Calculate the latest six months
  const monthlyData = useMemo(() => {
    const today = new Date();

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - 5 + index,
        1
      );

      const count = applications.filter((job) => {
        if (!job.applicationDate) return false;

        const applicationDate = new Date(
          `${job.applicationDate}T00:00:00`
        );

        return (
          applicationDate.getFullYear() === date.getFullYear() &&
          applicationDate.getMonth() === date.getMonth()
        );
      }).length;

      return {
        month: date.toLocaleString("en-US", { month: "short" }),
        year: date.getFullYear(),
        count,
      };
    });
  }, [applications]);

  const maxMonthlyCount = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  const stats = [
    {
      label: "Total Applications",
      value: total,
      icon: "▤",
      color: "analytics-total",
      description: "All recorded applications",
    },
    {
      label: "Interviews",
      value: interviewCount,
      icon: "◎",
      color: "analytics-interview",
      description: "Interview opportunities",
    },
    {
      label: "Selected",
      value: selectedCount,
      icon: "✓",
      color: "analytics-selected",
      description: "Successful applications",
    },
    {
      label: "Rejected",
      value: rejectedCount,
      icon: "×",
      color: "analytics-rejected",
      description: "Unsuccessful applications",
    },
  ];

  if (loading) {
    return <p className="loading-state">Loading analytics...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        Failed to load analytics: {error}
      </p>
    );
  }

  return (
    <div className="analytics-page">

      {/* PAGE HEADER */}
      <header className="analytics-header">
        <div>
          <p className="eyebrow">YOUR CAREER WORKSPACE</p>
          <h1>Analytics & Insights</h1>
          <p className="analytics-subtitle">
            Understand your job search performance and track your progress.
          </p>
        </div>

        <div className="analytics-date">
          <span>REPORT PERIOD</span>
          <strong>Last 6 months</strong>
        </div>
      </header>

      {/* KPI CARDS */}
      <section className="analytics-stats-grid">
        {stats.map((stat) => (
          <article className="analytics-stat-card" key={stat.label}>
            <div className="analytics-stat-top">
              <span>{stat.label}</span>
              <div className={`analytics-stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <h2>{stat.value}</h2>
            <p>{stat.description}</p>
          </article>
        ))}
      </section>

      {/* CHARTS */}
      <section className="analytics-grid">

        {/* STATUS DISTRIBUTION */}
        <article className="analytics-card">
          <div className="analytics-card-header">
            <div>
              <h2>Application Status</h2>
              <p>Breakdown of your application pipeline</p>
            </div>
            <span className="analytics-card-icon">◉</span>
          </div>

          <div className="status-chart">
            {statusData.map((item) => {
              const percentage = total
                ? (item.count / total) * 100
                : 0;

              return (
                <div className="status-chart-row" key={item.label}>
                  <div className="status-chart-info">
                    <div className="status-chart-name">
                      <span
                        className="status-dot"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.label}</span>
                    </div>

                    <div className="status-chart-value">
                      <strong>{item.count}</strong>
                      <span>{percentage.toFixed(0)}%</span>
                    </div>
                  </div>

                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chart-footer">
            <span>Total tracked applications</span>
            <strong>{total}</strong>
          </div>
        </article>

        {/* MONTHLY ACTIVITY */}
        <article className="analytics-card">
          <div className="analytics-card-header">
            <div>
              <h2>Monthly Activity</h2>
              <p>Applications submitted over six months</p>
            </div>
            <span className="analytics-card-icon">▥</span>
          </div>

          <div className="monthly-chart">
            {monthlyData.map((item) => {
              const height = item.count
                ? Math.max((item.count / maxMonthlyCount) * 100, 8)
                : 0;

              return (
                <div
                  className="monthly-bar-item"
                  key={`${item.year}-${item.month}`}
                >
                  <span className="monthly-value">{item.count}</span>

                  <div className="monthly-bar-track">
                    <div
                      className="monthly-bar-fill"
                      style={{ height: `${height}%` }}
                    />
                  </div>

                  <span className="monthly-label">{item.month}</span>
                </div>
              );
            })}
          </div>

          <div className="chart-footer">
            <span>Applications in selected period</span>
            <strong>
              {monthlyData.reduce((sum, item) => sum + item.count, 0)}
            </strong>
          </div>
        </article>
      </section>

      {/* CONVERSION ANALYSIS */}
      <section className="conversion-card">
        <div className="analytics-card-header">
          <div>
            <h2>Job Search Performance</h2>
            <p>How your applications are progressing</p>
          </div>
          <span className="analytics-card-icon">↗</span>
        </div>

        <div className="conversion-grid">
          <div className="conversion-item">
            <div className="conversion-label">
              <span>Interview Rate</span>
              <strong>{interviewRate}%</strong>
            </div>

            <div className="conversion-track">
              <div
                className="conversion-fill interview-fill"
                style={{ width: `${interviewRate}%` }}
              />
            </div>

            <p>
              {interviewCount} of {total} applications currently in interview
              status
            </p>
          </div>

          <div className="conversion-item">
            <div className="conversion-label">
              <span>Selection Rate</span>
              <strong>{selectionRate}%</strong>
            </div>

            <div className="conversion-track">
              <div
                className="conversion-fill selected-fill"
                style={{ width: `${selectionRate}%` }}
              />
            </div>

            <p>
              {selectedCount} of {total} applications currently selected
            </p>
          </div>
        </div>

        <p className="analytics-note">
          These rates are based on current application statuses, not historical
          interview or selection events.
        </p>
      </section>

      {/* EMPTY STATE */}
      {total === 0 && (
        <div className="analytics-empty">
          <div className="analytics-empty-icon">▤</div>
          <h3>Your analytics will appear here</h3>
          <p>
            Add your first job application to start tracking your job search
            performance.
          </p>
        </div>
      )}

    </div>
  );
}

export default Analytics;


import { useState } from "react";
import { useJobs } from "../context/JobContext";
import "../App.css";

function Dashboard() {
  const {
    jobs: applications,
    loading,
    error,
    addJob,
    editJob,
    removeJob,
  } = useJobs();

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editCompany, setEditCompany] = useState("");
  const [editRole, setEditRole] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");

  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);

  // ADD APPLICATION
  async function handleAddJob(event) {
    event.preventDefault();

    if (!company.trim() || !role.trim()) {
      setActionError("Please enter company name and job role.");
      return;
    }

    const newJob = {
      companyName: company.trim(),
      jobRole: role.trim(),
      status: "Applied",
      applicationDate: new Date().toISOString().split("T")[0],
    };

    try {
      setSaving(true);
      setActionError("");

      await addJob(newJob);

      setCompany("");
      setRole("");
    } catch (err) {
      setActionError(err.message || "Unable to add application.");
    } finally {
      setSaving(false);
    }
  }

  // DELETE APPLICATION
  async function handleDeleteJob(id) {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      setActionError("");
      await removeJob(id);
    } catch (err) {
      setActionError(err.message);
    }
  }

  // UPDATE APPLICATION STATUS
  async function handleUpdateStatus(job, newStatus) {
    try {
      setActionError("");

      await editJob(job.id, {
        ...job,
        status: newStatus,
      });
    } catch (err) {
      setActionError(err.message);
    }
  }

  // START EDITING
  function startEditing(job) {
    setEditingId(job.id);
    setEditCompany(job.companyName);
    setEditRole(job.jobRole);
  }

  // CANCEL EDITING
  function cancelEditing() {
    setEditingId(null);
    setEditCompany("");
    setEditRole("");
  }

  // SAVE EDITED APPLICATION
  async function saveEdit(id) {
    if (!editCompany.trim() || !editRole.trim()) {
      setActionError("Company and job role cannot be empty.");
      return;
    }

    const existingJob = applications.find((job) => job.id === id);

    if (!existingJob) return;

    try {
      setActionError("");

      await editJob(id, {
        ...existingJob,
        companyName: editCompany.trim(),
        jobRole: editRole.trim(),
      });

      cancelEditing();
    } catch (err) {
      setActionError(err.message);
    }
  }

  // SEARCH, FILTER AND SORT
  const filteredApplications = applications
    .filter((job) => {
      const term = searchTerm.toLowerCase().trim();

      const matchesSearch =
        job.companyName.toLowerCase().includes(term) ||
        job.jobRole.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || job.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.companyName.localeCompare(b.companyName);
      }

      if (sortOrder === "desc") {
        return b.companyName.localeCompare(a.companyName);
      }

      return 0;
    });

  // DASHBOARD STATISTICS
  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: "▤",
      style: "total",
    },
    {
      label: "Applied",
      value: applications.filter((job) => job.status === "Applied").length,
      icon: "↗",
      style: "applied",
    },
    {
      label: "Interviews",
      value: applications.filter((job) => job.status === "Interview").length,
      icon: "◎",
      style: "interview",
    },
    {
      label: "Rejected",
      value: applications.filter((job) => job.status === "Rejected").length,
      icon: "×",
      style: "rejected",
    },
    {
      label: "Selected",
      value: applications.filter((job) => job.status === "Selected").length,
      icon: "✓",
      style: "selected",
    },
  ];

  if (loading) {
    return <div className="loading-state">Loading your dashboard...</div>;
  }

  if (error) {
    return (
      <div className="error-message">
        Unable to load applications: {error}
      </div>
    );
  }

  return (
    <div className="dashboard-content">

      {/* HEADER */}
      <header className="dashboard-header">
        <p className="eyebrow">WORKSPACE / OVERVIEW</p>
        <h1>Job Application Tracker</h1>
        <p className="subtitle">
          Keep track of your opportunities and stay ahead in your job search.
        </p>
      </header>

      {/* STATISTICS */}
      <section className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span>{stat.label}</span>
              <span className={`stat-icon ${stat.style}`}>
                {stat.icon}
              </span>
            </div>

            <h3>{stat.value}</h3>
          </div>
        ))}
      </section>

      {/* APPLICATION SEARCH AND FILTERS */}
      <section className="dashboard-toolbar">
        <div className="toolbar-heading">
          <h2>Applications</h2>
          <span>{filteredApplications.length} records</span>
        </div>

        <div className="toolbar">
          <input
            type="text"
            placeholder="Search company or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Applications</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Default Order</option>
            <option value="asc">Company: A to Z</option>
            <option value="desc">Company: Z to A</option>
          </select>
        </div>
      </section>

      {/* ADD APPLICATION */}
      <section className="form-card dashboard-form-card">
        <div className="form-card-heading">
          <div>
            <p className="eyebrow">NEW OPPORTUNITY</p>
            <h2>Add New Application</h2>
            <p>Record a company and the role you've applied for.</p>
          </div>

          <span className="form-card-icon">＋</span>
        </div>

        <form className="form-fields" onSubmit={handleAddJob}>
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <button className="btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "+ Add Application"}
          </button>
        </form>
      </section>

      {/* ERROR MESSAGE */}
      {actionError && (
        <p className="error-message">{actionError}</p>
      )}

      {/* APPLICATION LIST */}
      <section className="applications-section">
        <div className="section-heading">
          <div>
            <h2 className="section-title">Your Applications</h2>
            <p>Manage and update your job application progress.</p>
          </div>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="empty-state">
  <h3>No applications yet</h3>
  <p>
    Your next opportunity starts here.
    Add your first application to get started.
  </p>
</div>
        ) : (
          <div className="job-list">
            {filteredApplications.map((job) => (
              <article className="job-card" key={job.id}>

                {editingId === job.id ? (
                  <div className="job-edit-fields">
                    <input
                      value={editCompany}
                      placeholder="Company name"
                      onChange={(e) => setEditCompany(e.target.value)}
                    />

                    <input
                      value={editRole}
                      placeholder="Job role"
                      onChange={(e) => setEditRole(e.target.value)}
                    />

                    <button
                      className="btn-primary"
                      onClick={() => saveEdit(job.id)}
                    >
                      Save
                    </button>

                    <button
                      className="btn-secondary"
                      onClick={cancelEditing}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="job-info">
                    <div className="company-avatar">
                      {job.companyName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3>{job.companyName}</h3>
                      <p>{job.jobRole}</p>
                      <span className="job-date">
                        Applied: {job.applicationDate || "Date unavailable"}
                      </span>
                    </div>
                  </div>
                )}

                <div className="job-actions">
                  <span
                    className={`status-badge status-${job.status.toLowerCase()}`}
                  >
                    {job.status}
                  </span>

                  <select
                    aria-label={`Update status for ${job.companyName}`}
                    value={job.status}
                    onChange={(e) =>
                      handleUpdateStatus(job, e.target.value)
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>

                  {editingId !== job.id && (
                    <button
                      className="btn-secondary"
                      onClick={() => startEditing(job)}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    className="btn-danger"
                    onClick={() => handleDeleteJob(job.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;

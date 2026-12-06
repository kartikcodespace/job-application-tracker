
import { useState } from "react";
import { useJobs } from "../context/JobContext";

function Applications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Temporary design-preview data
  const { jobs: applications } = useJobs();

  // Search and filter preview records
  const filteredApplications = applications.filter((job) => {
    const matchesSearch =
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.jobRole.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="applications-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE / APPLICATIONS</p>
          <h1>My Applications</h1>
          <p className="subtitle">
            Track, organize and manage your job opportunities.
          </p>
        </div>

        <div className="application-count">
          <span>Total applications</span>
          <strong>{applications.length}</strong>
        </div>
      </div>

      {/* Search and filter */}
      <div className="applications-toolbar">

        <input
          type="text"
         placeholder="Search company or job role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>

      </div>

      {/* Applications table */}
      <section className="applications-table-card">

        <div className="table-heading">
          <div>
            <h2>Application Records</h2>
            <p>Review your current job opportunities.</p>
          </div>

          <span className="record-count">
            {filteredApplications.length} records
          </span>
        </div>

        <div className="table-wrapper">

          <table className="applications-table">

            <thead>
              <tr>
                <th>company</th>
                <th>Job Role</th>
                <th>Application Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="4" className="table-empty">
                    No matching applications found.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((job) => (
                  <tr key={job.id}>

                    <td className="companyName-cell">
                      {job.companyName}
                    </td>

                    <td>{job.jobRole}</td>

                    <td>{job.applicationDate}</td>

                    <td>
                      <span
                        className={`status-badge status-${job.status.toLowerCase()}`}
                      >
                        {job.status}
                      </span>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>

        </div>

      </section>

      

    </div>
  );
}

export default Applications;

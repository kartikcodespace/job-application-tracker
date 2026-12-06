function JobCard({ job }) {
  return (
    <div>
      <h2>{job.company}</h2>
      <p>Role: {job.role}</p>
      <p>Status: {job.status}</p>
    </div>
  );
}

export default JobCard;
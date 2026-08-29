function RecommendedJobs({ jobs }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <h3 style={{ fontSize: "16px" }}>Recommended Jobs for You</h3>
      </div>

      {jobs.length === 0 && <p style={{ color: "#71717a", fontSize: "13px" }}>Add skills to see job matches.</p>}

      {jobs.map((job) => (
        <div
          key={job.title}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderTop: "1px solid #262a3b",
          }}
        >
          <div>
            <p style={{ fontWeight: "600" }}>{job.title}</p>
            <p style={{ color: "#a1a1aa", fontSize: "13px" }}>{job.company}</p>
          </div>
          <span style={{ color: "#22c55e", fontSize: "13px" }}>{job.matchPercent}% Match</span>
        </div>
      ))}
    </div>
  );
}

export default RecommendedJobs;
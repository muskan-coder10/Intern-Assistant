function StatsRow({ resumeScore, jobsMatched, skillsLearned, applications }) {
  const stats = [
    { label: "Resume Score", value: `${resumeScore}/100` },
    { label: "Jobs Matched", value: jobsMatched },
    { label: "Skills Learned", value: skillsLearned },
    { label: "Applications", value: applications },
  ];

  return (
    <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
      {stats.map((stat) => (
        <div key={stat.label} className="card" style={{ flex: 1 }}>
          <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "8px" }}>
            {stat.label}
          </p>
          <h2 style={{ fontSize: "24px" }}>{stat.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default StatsRow;
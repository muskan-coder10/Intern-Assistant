function ATSScoreCard({ score }) {
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "10px" }}>ATS Score</p>
      <h1 style={{ fontSize: "36px", color: "#22c55e" }}>{score}/100</h1>
      <p style={{ color: "#22c55e", fontSize: "13px", marginTop: "6px" }}>
        {score >= 70 ? "Great Score!" : "Needs Improvement"}
      </p>
    </div>
  );
}

export default ATSScoreCard;
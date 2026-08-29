function ScoreCard({ score }) {
  const status = score >= 70 ? "Good" : score >= 40 ? "Average" : "Needs Work";
  const color = score >= 70 ? "#22c55e" : score >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div className="card" style={{ textAlign: "center" }}>
      <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "10px" }}>
        Placement Readiness Score
      </p>
      <h1 style={{ fontSize: "38px", color }}>{score}%</h1>
      <p style={{ color, fontWeight: "600" }}>{status}</p>
      <p style={{ color: "#71717a", fontSize: "12px", marginTop: "6px" }}>
        {score >= 70 ? "Keep going! You're on track." : "Upload a resume and add skills to improve."}
      </p>
    </div>
  );
}

export default ScoreCard;
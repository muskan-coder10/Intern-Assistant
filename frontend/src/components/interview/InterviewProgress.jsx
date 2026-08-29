function InterviewProgress({ current, total }) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="card" style={{ marginBottom: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <h3 style={{ fontSize: "16px" }}>Interview Progress</h3>
        <span style={{ color: "#a1a1aa", fontSize: "13px" }}>{current} / {total}</span>
      </div>
      <div style={{ background: "#262a3b", borderRadius: "6px", height: "6px" }}>
        <div style={{ width: `${percent}%`, background: "#6366f1", height: "100%", borderRadius: "6px" }} />
      </div>
    </div>
  );
}

export default InterviewProgress;
function RoadmapProgress({ progress, targetRole }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <h3 style={{ fontSize: "16px" }}>Your Roadmap Progress</h3>
        <span style={{ color: "#a1a1aa", fontSize: "13px" }}>{targetRole}</span>
      </div>
      <div style={{ background: "#262a3b", borderRadius: "8px", height: "8px", overflow: "hidden" }}>
        <div style={{ width: `${progress}%`, background: "#6366f1", height: "100%" }} />
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px", color: "#a1a1aa" }}>{progress}% Complete</p>
    </div>
  );
}

export default RoadmapProgress;
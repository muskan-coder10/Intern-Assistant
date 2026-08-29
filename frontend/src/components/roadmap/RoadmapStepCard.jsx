function RoadmapStepCard({ title, status, week }) {
  const colors = {
    completed: "#22c55e",
    "in-progress": "#6366f1",
    upcoming: "#71717a",
  };
  const labels = {
    completed: "Completed",
    "in-progress": "In Progress",
    upcoming: "Upcoming",
  };

  return (
    <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
      <div>
        <p style={{ color: "#a1a1aa", fontSize: "12px" }}>{week}</p>
        <p style={{ fontWeight: "600" }}>{title}</p>
      </div>
      <span style={{ color: colors[status], fontSize: "13px" }}>{labels[status]}</span>
    </div>
  );
}

export default RoadmapStepCard;
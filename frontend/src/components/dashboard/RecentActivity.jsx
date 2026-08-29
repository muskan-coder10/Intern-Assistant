function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

function RecentActivity({ activities }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>Recent Activity</h3>
      {activities.length === 0 && <p style={{ color: "#71717a", fontSize: "13px" }}>No activity yet.</p>}
      {activities.map((activity, i) => (
        <div
          key={i}
          style={{
            padding: "10px 0",
            borderTop: i !== 0 ? "1px solid #262a3b" : "none",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: "14px" }}>{activity.text}</span>
          <span style={{ color: "#71717a", fontSize: "12px" }}>{timeAgo(activity.time)}</span>
        </div>
      ))}
    </div>
  );
}

export default RecentActivity;
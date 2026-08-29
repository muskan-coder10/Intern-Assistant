function ProfileSummaryCard({ user }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Profile Summary</h3>
      <div style={{ fontSize: "13px", color: "#a1a1aa", lineHeight: "2" }}>
        {user?.status === "student" ? (
          <p>Year: <span style={{ color: "#fff" }}>{user?.year || "N/A"}</span></p>
        ) : (
          <p>Experience: <span style={{ color: "#fff" }}>{user?.experience || "N/A"}</span></p>
        )}
        <p>Branch: <span style={{ color: "#fff" }}>{user?.branch || "N/A"}</span></p>
        <p>Domain: <span style={{ color: "#fff" }}>{user?.domain || "N/A"}</span></p>
      </div>
    </div>
  );
}

export default ProfileSummaryCard;
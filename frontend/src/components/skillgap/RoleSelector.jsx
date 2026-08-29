function RoleSelector({ role }) {
  return (
    <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
      <div>
        <p style={{ color: "#a1a1aa", fontSize: "13px" }}>Target Role</p>
        <h3 style={{ fontSize: "18px" }}>{role || "Not set"}</h3>
      </div>
    </div>
  );
}

export default RoleSelector;
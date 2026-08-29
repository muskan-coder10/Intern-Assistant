function YourSkillsList({ skills }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>Your Skills</h3>
      {skills.length === 0 && <p style={{ color: "#71717a", fontSize: "13px" }}>No skills added yet.</p>}
      {skills.map((skill) => (
        <div key={skill.name} style={{ marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
            <span>{skill.name}</span>
            <span style={{ color: "#a1a1aa" }}>{skill.level}%</span>
          </div>
          <div style={{ background: "#262a3b", borderRadius: "6px", height: "6px" }}>
            <div style={{ width: `${skill.level}%`, background: "#22c55e", height: "100%", borderRadius: "6px" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default YourSkillsList;
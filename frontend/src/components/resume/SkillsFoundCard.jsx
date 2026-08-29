function SkillsFoundCard({ skills }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Skills Found</h3>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {skills.map((skill) => (
          <span key={skill} style={{ background: "#262a3b", padding: "5px 12px", borderRadius: "6px", fontSize: "12px" }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default SkillsFoundCard;
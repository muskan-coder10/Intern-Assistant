function JobCard({ title, company, location, matchPercent, tags, applyLink }) {
  return (
    <div className="card" style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontWeight: "600" }}>{title}</p>
          <p style={{ color: "#a1a1aa", fontSize: "13px" }}>{company} • {location}</p>
        </div>
        <span style={{ color: "#22c55e", fontSize: "13px" }}>{matchPercent}% Match</span>
      </div>
      <div style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {tags.map((tag) => (
          <span key={tag} style={{ background: "#262a3b", padding: "4px 10px", borderRadius: "6px", fontSize: "12px" }}>
            {tag}
          </span>
        ))}
      </div>
      {applyLink && (
        <a
          href={applyLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "12px",
            padding: "6px 14px",
            borderRadius: "6px",
            background: "#6366f1",
            color: "#fff",
            fontSize: "13px",
            textDecoration: "none",
          }}
        >
          Find similar on Internshala
        </a>
      )}
    </div>
  );
}

export default JobCard;
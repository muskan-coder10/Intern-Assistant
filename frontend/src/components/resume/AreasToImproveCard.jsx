function AreasToImproveCard({ improvements }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Areas to Improve</h3>
      {improvements.map((item) => (
        <p key={item} style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "8px" }}>
          🔴 {item}
        </p>
      ))}
    </div>
  );
}

export default AreasToImproveCard;
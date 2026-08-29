function ImprovementTipCard({ tip }) {
  return (
    <div className="card" style={{ marginTop: "16px" }}>
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Improvement Tip</h3>
      <p style={{ color: "#a1a1aa", fontSize: "13px", lineHeight: "1.6" }}>{tip}</p>
    </div>
  );
}

export default ImprovementTipCard;
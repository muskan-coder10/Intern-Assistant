function StrengthsCard({ strengths }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Strengths</h3>
      {strengths.map((item) => (
        <p key={item} style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "8px" }}>
          🟢 {item}
        </p>
      ))}
    </div>
  );
}

export default StrengthsCard;
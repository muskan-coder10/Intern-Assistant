function AIRecommendationCard({ recommendation }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>AI Recommendation</h3>
      <p style={{ color: "#a1a1aa", fontSize: "13px", lineHeight: "1.6" }}>{recommendation}</p>
    </div>
  );
}

export default AIRecommendationCard;
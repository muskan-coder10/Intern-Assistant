function AIFeedbackCard({ verdict, score, feedback, confidence, grammar }) {
  const color = score >= 8 ? "#22c55e" : score >= 5 ? "#f59e0b" : "#ef4444";
  const confColor = confidence?.score >= 70 ? "#22c55e" : confidence?.score >= 40 ? "#f59e0b" : "#ef4444";
  const grammarColor = grammar?.score >= 85 ? "#22c55e" : grammar?.score >= 65 ? "#6366f1" : grammar?.score >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div className="card" style={{ marginTop: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <h3 style={{ fontSize: "16px" }}>AI Feedback</h3>
        <span style={{ color, fontSize: "13px" }}>{verdict} • {score}/10</span>
      </div>
      <p style={{ color: "#a1a1aa", fontSize: "13px", lineHeight: "1.6", marginBottom: "12px" }}>{feedback}</p>

      {confidence && (
        <div style={{ borderTop: "1px solid #262a3b", paddingTop: "10px", marginBottom: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "#a1a1aa" }}>Tone Analysis (AI)</span>
            <span style={{ fontSize: "13px", color: confColor }}>
              {confidence.emoji} {confidence.label} • {confidence.score}%
            </span>
          </div>
          <div style={{ background: "#262a3b", borderRadius: "6px", height: "6px", marginTop: "8px" }}>
            <div style={{ width: `${confidence.score}%`, background: confColor, height: "100%", borderRadius: "6px" }} />
          </div>
        </div>
      )}

      {grammar && (
        <div style={{ borderTop: "1px solid #262a3b", paddingTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <span style={{ fontSize: "13px", color: "#a1a1aa" }}>Grammar Check (AI)</span>
            <span style={{ fontSize: "13px", color: grammarColor }}>{grammar.label} • {grammar.score}/100</span>
          </div>
          {grammar.issues.map((issue, i) => (
            <p key={i} style={{ fontSize: "12px", color: "#71717a", marginTop: "4px" }}>• {issue}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default AIFeedbackCard;
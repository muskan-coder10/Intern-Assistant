function getEmoji(percent) {
  if (percent >= 80) return "🤩";
  if (percent >= 60) return "😊";
  if (percent >= 40) return "🙂";
  return "😕";
}

function ResultSummary({ topic, answers, onRestart }) {
  const totalScore = answers.reduce((sum, a) => sum + a.score, 0);
  const maxScore = answers.length * 10;
  const percent = Math.round((totalScore / maxScore) * 100);
  const color = percent >= 70 ? "#22c55e" : percent >= 40 ? "#f59e0b" : "#ef4444";
  const emoji = getEmoji(percent);

  const improvementAreas = answers.filter((a) => a.score < 7);

  return (
    <div>
      <div className="card" style={{ textAlign: "center", marginBottom: "20px" }}>
        <div style={{ fontSize: "48px", marginBottom: "8px" }}>{emoji}</div>
        <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "6px" }}>
          {topic} — Final Result
        </p>
        <h1 style={{ fontSize: "38px", color }}>{totalScore}/{maxScore}</h1>
        <p style={{ color, fontWeight: "600" }}>{percent}%</p>
        <p style={{ color: "#a1a1aa", fontSize: "13px", marginTop: "8px" }}>
          You attempted {answers.length} out of {answers.length} questions
        </p>
        <button
          onClick={onRestart}
          style={{
            marginTop: "16px",
            background: "#6366f1",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Return to Interview
        </button>
      </div>

      {improvementAreas.length > 0 && (
        <div className="card" style={{ marginBottom: "20px" }}>
          <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Areas to Improve</h3>
          {improvementAreas.map((a, i) => (
            <p key={i} style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "6px" }}>
              🔴 {a.question}
            </p>
          ))}
        </div>
      )}

      {answers.map((a, i) => (
        <div key={i} className="card" style={{ marginBottom: "12px" }}>
          <p style={{ color: "#a1a1aa", fontSize: "12px", marginBottom: "4px" }}>
            Question {i + 1}
          </p>
          <p style={{ fontWeight: "600", marginBottom: "8px" }}>{a.question}</p>
          <p style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "8px" }}>
            <span style={{ color: "#fff" }}>Your Answer: </span>{a.answer}
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: a.score >= 7 ? "#22c55e" : a.score >= 4 ? "#f59e0b" : "#ef4444" }}>
              {a.verdict} • {a.score}/10
            </span>
          </div>
          <p style={{ fontSize: "12px", color: "#71717a", marginTop: "6px" }}>{a.tip}</p>
        </div>
      ))}
    </div>
  );
}

export default ResultSummary;
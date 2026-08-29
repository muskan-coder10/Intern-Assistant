function QuestionCard({ question, current, total }) {
  return (
    <div className="card">
      <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "8px" }}>
        Question {current} / {total}
      </p>
      <h3 style={{ fontSize: "18px" }}>{question}</h3>
    </div>
  );
}

export default QuestionCard;
function TopicCard({ name, totalQuestions, onClick }) {
  return (
    <div
      className="card"
      onClick={onClick}
      style={{ cursor: "pointer", transition: "transform 0.1s" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <h3 style={{ fontSize: "16px", marginBottom: "6px" }}>{name}</h3>
      <p style={{ color: "#a1a1aa", fontSize: "13px" }}>{totalQuestions} Questions</p>
    </div>
  );
}

export default TopicCard;
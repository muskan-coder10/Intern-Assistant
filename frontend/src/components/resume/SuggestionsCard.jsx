function SuggestionsCard({ suggestions }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>Suggestions</h3>
      {suggestions.map((item) => (
        <p key={item} style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "8px" }}>
          • {item}
        </p>
      ))}
    </div>
  );
}

export default SuggestionsCard;
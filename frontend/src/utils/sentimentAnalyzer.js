const CONFIDENT_WORDS = ["definitely", "clearly", "certainly", "always", "because", "therefore", "specifically", "for example"];
const UNCERTAIN_WORDS = ["maybe", "i think", "not sure", "probably", "kind of", "sort of", "i guess", "um", "uh"];

export function analyzeConfidence(text) {
  const lower = text.toLowerCase();
  const wordCount = text.trim().split(/\s+/).length;

  const confidentMatches = CONFIDENT_WORDS.filter((w) => lower.includes(w)).length;
  const uncertainMatches = UNCERTAIN_WORDS.filter((w) => lower.includes(w)).length;

  let score = 50;
  score += confidentMatches * 12;
  score -= uncertainMatches * 15;

  if (wordCount > 30) score += 10;
  if (wordCount < 8) score -= 15;

  score = Math.max(0, Math.min(100, score));

  let label, emoji;
  if (score >= 70) {
    label = "Confident";
    emoji = "💪";
  } else if (score >= 40) {
    label = "Neutral";
    emoji = "🙂";
  } else {
    label = "Hesitant";
    emoji = "😟";
  }

  return { score, label, emoji };
}
import nlp from "compromise";

export function checkGrammar(text) {
  const doc = nlp(text);
  const issues = [];

  // 1. Check for sentence structure — does it have a subject and verb?
  const sentences = doc.sentences().out("array");
  let incompleteSentences = 0;

  sentences.forEach((sentence) => {
    const sentDoc = nlp(sentence);
    const hasVerb = sentDoc.verbs().out("array").length > 0;
    const hasNoun = sentDoc.nouns().out("array").length > 0 || sentDoc.pronouns().out("array").length > 0;
    if (!hasVerb || !hasNoun) {
      incompleteSentences++;
    }
  });

  if (incompleteSentences > 0) {
    issues.push(`${incompleteSentences} sentence(s) may be incomplete (missing subject or verb).`);
  }

  // 2. Check capitalization at sentence start
  const startsLowercase = sentences.filter((s) => /^[a-z]/.test(s.trim())).length;
  if (startsLowercase > 0) {
    issues.push(`${startsLowercase} sentence(s) don't start with a capital letter.`);
  }

  // 3. Check for very long run-on sentences (more than 40 words)
  const longSentences = sentences.filter((s) => s.trim().split(/\s+/).length > 40).length;
  if (longSentences > 0) {
    issues.push(`${longSentences} sentence(s) are very long — consider breaking them up.`);
  }

  // 4. Check repeated words (stutter-like repetition, e.g. "the the")
  const repeatedWordMatch = text.match(/\b(\w+)\s+\1\b/gi);
  if (repeatedWordMatch) {
    issues.push(`Repeated word(s) found: "${repeatedWordMatch[0]}".`);
  }

  // 5. Basic punctuation check — does it end with proper punctuation?

  const endsProperlyCount = sentences.filter((s) => /[.!?]$/.test(s.trim())).length;
  if (sentences.length > 0 && endsProperlyCount < sentences.length) {
    issues.push("Some sentences may be missing ending punctuation.");
  }

  // Calculate grammar score out of 100
  let score = 100;
  score -= incompleteSentences * 15;
  score -= startsLowercase * 5;
  score -= longSentences * 5;
  score -= repeatedWordMatch ? repeatedWordMatch.length * 10 : 0;
  score = Math.max(0, Math.min(100, score));

  let label;
  if (score >= 85) label = "Excellent";
  else if (score >= 65) label = "Good";
  else if (score >= 40) label = "Fair";
  else label = "Needs Work";

  return {
    score,
    label,
    issues: issues.length > 0 ? issues : ["No major grammar issues detected."],
  };
}
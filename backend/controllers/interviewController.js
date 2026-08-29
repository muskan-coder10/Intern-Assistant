const TOPICS = require("../utils/interviewQuestions");

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

exports.getTopics = (req, res) => {
  const topicNames = Object.keys(TOPICS).map((name) => ({
    name,
    totalQuestions: TOPICS[name].length,
  }));
  res.status(200).json(topicNames);
};

exports.getTopicQuestions = (req, res) => {
  const { topic } = req.params;
  const questions = TOPICS[topic];
  if (!questions) {
    return res.status(404).json({ message: "Topic not found" });
  }

  const indices = shuffleArray(questions.map((_, i) => i));
  const questionList = indices.map((originalIndex) => ({
    index: originalIndex,
    question: questions[originalIndex].question,
  }));

  res.status(200).json({ topic, total: questions.length, questions: questionList });
};

exports.submitAnswer = (req, res) => {
  try {
    const { topic, index, answer } = req.body;
    const q = TOPICS[topic]?.[index];

    if (!q) {
      return res.status(404).json({ message: "Question not found" });
    }

    // No answer given at all
    if (!answer || answer.trim().length === 0) {
      return res.status(200).json({
        score: 0,
        verdict: "No Answer",
        feedback: "You didn't provide an answer for this question.",
        tip: `You should have covered: ${q.keywords.slice(0, 3).join(", ")}.`,
      });
    }

    const lowerAnswer = answer.toLowerCase();
    const matchedKeywords = q.keywords.filter((k) => lowerAnswer.includes(k));
    const matchRatio = matchedKeywords.length / q.keywords.length;

    // Too short to be a real answer
    if (answer.trim().length < 10) {
      return res.status(200).json({
        score: 0,
        verdict: "Too Short",
        feedback: "Your answer is too short to be evaluated properly.",
        tip: `Try to explain the concept in full sentences. Cover: ${q.keywords.slice(0, 3).join(", ")}.`,
      });
    }

    // No relevant keywords at all — likely wrong/irrelevant answer
    if (matchedKeywords.length === 0) {
      return res.status(200).json({
        score: 0,
        verdict: "Incorrect",
        feedback: "Your answer doesn't address the key concepts related to this question.",
        tip: `Focus on explaining: ${q.keywords.slice(0, 3).join(", ")}.`,
      });
    }

    const score = Math.round(matchRatio * 10);

    let verdict, feedback, tip;

    if (score >= 8) {
      verdict = "Great Answer";
      feedback = "You covered the key concepts well and explained them clearly.";
      tip = "Try adding a real-world example next time to make it even stronger.";
    } else if (score >= 5) {
      verdict = "Good Answer";
      feedback = "You explained the main idea, but missed a few important details.";
      tip = `Consider mentioning: ${q.keywords.slice(0, 3).join(", ")}.`;
    } else {
      verdict = "Needs Improvement";
      feedback = "Your answer is missing several key concepts related to this topic.";
      tip = `Focus on explaining: ${q.keywords.slice(0, 3).join(", ")}.`;
    }

    res.status(200).json({ score, verdict, feedback, tip });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
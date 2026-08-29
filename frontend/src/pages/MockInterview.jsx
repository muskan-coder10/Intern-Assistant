import { useEffect, useState } from "react";
import TopicCard from "../components/interview/TopicCard";
import InterviewProgress from "../components/interview/InterviewProgress";
import QuestionCard from "../components/interview/QuestionCard";
import AnswerInput from "../components/interview/AnswerInput";
import AIFeedbackCard from "../components/interview/AIFeedbackCard";
import ImprovementTipCard from "../components/interview/ImprovementTipCard";
import ResultSummary from "../components/interview/ResultSummary";
import { getTopics, getTopicQuestions, submitAnswer } from "../services/interviewService";
import ExpressionMonitor from "../components/interview/ExpressionMonitor";
import { analyzeConfidence } from "../utils/sentimentAnalyzer";
import { checkGrammar } from "../utils/grammarChecker";

function MockInterview() {
  const [view, setView] = useState("topics");
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentPos, setCurrentPos] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await getTopics();
        setTopics(data);
      } catch {
        setTopics([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const startTopic = async (topicName) => {
    setLoading(true);
    try {
      const data = await getTopicQuestions(topicName);
      setSelectedTopic(topicName);
      setQuestions(data.questions);
      setCurrentPos(0);
      setAnswers([]);
      setFeedback(null);
      setView("quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (answerText) => {
    setSubmitting(true);
    try {
      const currentQ = questions[currentPos];
      const result = await submitAnswer(selectedTopic, currentQ.index, answerText);
      const confidence = analyzeConfidence(answerText);
      const grammar = checkGrammar(answerText);
      setFeedback({ ...result, confidence, grammar });
      setAnswers((prev) => [
        ...prev,
        { question: currentQ.question, answer: answerText, ...result, confidence, grammar },
      ]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentPos + 1 >= questions.length) {
      setView("result");
    } else {
      setCurrentPos((prev) => prev + 1);
      setFeedback(null);
    }
  };

  const handleRestart = () => {
    setView("topics");
    setSelectedTopic(null);
    setQuestions([]);
    setAnswers([]);
    setFeedback(null);
  };

  const handleBack = () => {
    setView("topics");
    setSelectedTopic(null);
    setQuestions([]);
    setAnswers([]);
    setFeedback(null);
  };

  if (loading) return <p>Loading...</p>;

  if (view === "topics") {
    return (
      <div>
        <h2 style={{ marginBottom: "6px" }}>AI Mock Interview</h2>
        <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "20px" }}>
          Choose a topic to start a 10-question mock interview.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {topics.map((t) => (
            <TopicCard
              key={t.name}
              name={t.name}
              totalQuestions={t.totalQuestions}
              onClick={() => startTopic(t.name)}
            />
          ))}
        </div>
      </div>
    );
  }

  if (view === "result") {
    return (
      <ResultSummary topic={selectedTopic} answers={answers} onRestart={handleRestart} />
    );
  }

  const currentQ = questions[currentPos];
  return (
    <div>
      <button
        onClick={handleBack}
        style={{
          background: "none",
          border: "none",
          color: "#a1a1aa",
          cursor: "pointer",
          marginBottom: "12px",
          fontSize: "13px",
          padding: 0,
        }}
      >
        ← Back to Topics
      </button>
      <h2 style={{ marginBottom: "20px" }}>{selectedTopic} — Mock Interview</h2>
      <ExpressionMonitor />
      <InterviewProgress current={currentPos + 1} total={questions.length} />
      <QuestionCard question={currentQ.question} current={currentPos + 1} total={questions.length} />

      {!feedback ? (
        <AnswerInput onSubmit={handleSubmit} disabled={submitting} />
      ) : (
        <>
          <AIFeedbackCard verdict={feedback.verdict} score={feedback.score} feedback={feedback.feedback} confidence={feedback.confidence} grammar={feedback.grammar} />
          <ImprovementTipCard tip={feedback.tip} />
          <button
            onClick={handleNext}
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
            {currentPos + 1 >= questions.length ? "See Final Result →" : "Next Question →"}
          </button>
        </>
      )}
    </div>
  );
}

export default MockInterview;
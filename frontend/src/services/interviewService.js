import api from "./api";

export const getTopics = async () => {
  const res = await api.get("/interview/topics");
  return res.data;
};

export const getTopicQuestions = async (topic) => {
  const res = await api.get(`/interview/topic/${encodeURIComponent(topic)}/questions`);
  return res.data;
};

export const submitAnswer = async (topic, index, answer) => {
  const res = await api.post("/interview/submit", { topic, index, answer });
  return res.data;
};
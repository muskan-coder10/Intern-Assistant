import api from "./api";

export const getRoadmap = async () => {
  const res = await api.get("/roadmap");
  return res.data;
};
const express = require("express");
const router = express.Router();
const { getTopics, getTopicQuestions, submitAnswer } = require("../controllers/interviewController");
const protect = require("../middleware/authMiddleware");

router.get("/topics", protect, getTopics);
router.get("/topic/:topic/questions", protect, getTopicQuestions);
router.post("/submit", protect, submitAnswer);

module.exports = router;
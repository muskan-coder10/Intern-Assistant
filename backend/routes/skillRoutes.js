const express = require("express");
const router = express.Router();
const { getSkillGap } = require("../controllers/skillController");
const protect = require("../middleware/authMiddleware");

router.get("/gap", protect, getSkillGap);

module.exports = router;
const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");
const Resume = require("../models/Resume");

const adminOnly = async (req, res, next) => {
  const me = await User.findById(req.userId);
  if (!me?.isAdmin) return res.status(403).json({ message: "Admin only" });
  next();
};

router.use(protect, adminOnly);

router.get("/users", async (req, res) => {
  const users = await User.find().select("-password -otp -otpExpiry").sort({ createdAt: -1 }).lean();
  const resumes = await Resume.find().sort({ createdAt: -1 }).lean();
  res.json(users.map((u) => ({
    ...u,
    resumes: resumes.filter((r) => String(r.user) === String(u._id)),
  })));
});

router.get("/resume/:id", async (req, res) => {
  const resume = await Resume.findById(req.params.id).select("+fileData");
  if (!resume?.fileData) return res.status(404).json({ message: "File not found" });
  res.attachment(resume.fileName).send(resume.fileData);
});

module.exports = router;
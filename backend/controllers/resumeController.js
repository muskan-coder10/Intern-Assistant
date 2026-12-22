const Resume = require("../models/Resume");
const analyzeResume = require("../utils/resumeAnalyzer");
const path = require("path");
const fs = require("fs");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    if (ext === ".doc") {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "Please upload PDF or DOCX" });
    }

    const analysis = await analyzeResume(req.file.path);

    // file MongoDB mein save, taaki Render redeploy par delete na ho
    const resume = await Resume.create({
      user: req.userId,
      fileName: req.file.originalname,
      filePath: req.file.filename,
      fileData: fs.readFileSync(req.file.path),
      ...analysis,
    });
    fs.unlinkSync(req.file.path);

    const { fileData, ...safe } = resume.toObject();
    res.status(201).json(safe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
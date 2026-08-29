const Resume = require("../models/Resume");
const analyzeResume = require("../utils/resumeAnalyzer");
const path = require("path");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    let analysis;

    if (ext === ".pdf") {
      analysis = await analyzeResume(req.file.path);
    } else {
      // Word docs: fallback (real .docx parsing can be added later with 'mammoth')
      analysis = {
        atsScore: 60,
        strengths: ["Resume uploaded successfully"],
        improvements: ["Upload a PDF for detailed AI analysis"],
        skillsFound: [],
        suggestions: ["PDF format gives more accurate analysis"],
      };
    }

    const resume = await Resume.create({
      user: req.userId,
      fileName: req.file.originalname,
      filePath: req.file.path,
      ...analysis,
    });

    res.status(201).json(resume);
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
const Resume = require("../models/Resume");
const JOBS = require("../utils/jobsData");

exports.getJobs = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 });
    const userSkills = (resume?.skillsFound || []).map((s) => s.toLowerCase().trim());

    const jobsWithMatch = JOBS.map((job) => {
      const matched = job.requiredSkills.filter((s) => userSkills.includes(s));
      const matchPercent = Math.round((matched.length / job.requiredSkills.length) * 100);
      return {
        title: job.title,
        company: job.company,
        location: job.location,
        matchPercent,
        tags: job.requiredSkills.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
      };
    }).sort((a, b) => b.matchPercent - a.matchPercent);

    res.status(200).json(jobsWithMatch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
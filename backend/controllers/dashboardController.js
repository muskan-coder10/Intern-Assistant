const User = require("../models/User");
const Resume = require("../models/Resume");
const JOBS = require("../utils/jobsData");
const getRequiredSkills = require("../utils/roleSkills");

exports.getDashboardStats = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 });

    const userSkills = (resume?.skillsFound || []).map((s) => s.toLowerCase().trim());

    const resumeScore = resume ? resume.atsScore : 0;
    const skillsLearned = userSkills.length;

    const jobsWithMatch = JOBS.map((job) => {
      const matched = job.requiredSkills.filter((s) => userSkills.includes(s));
      const matchPercent = Math.round((matched.length / job.requiredSkills.length) * 100);
      return { ...job, matchPercent };
    });

    const jobsMatched = jobsWithMatch.filter((j) => j.matchPercent >= 40).length;
    const recommendedJobs = jobsWithMatch.sort((a, b) => b.matchPercent - a.matchPercent).slice(0, 2);

    const requiredSkills = getRequiredSkills(user.domain);
    const knownRequired = requiredSkills.filter((s) => userSkills.includes(s));
    const roadmapProgress = requiredSkills.length
      ? Math.round((knownRequired.length / requiredSkills.length) * 100)
      : 0;

    const placementScore = Math.round((resumeScore + roadmapProgress) / 2);

    const recentActivity = [];
    if (resume) recentActivity.push({ text: "Resume analyzed", time: resume.createdAt });
    recentActivity.push({ text: "Profile updated", time: user.updatedAt });
    recentActivity.sort((a, b) => new Date(b.time) - new Date(a.time));

    res.status(200).json({
      resumeScore,
      jobsMatched,
      skillsLearned,
      applications: user.applicationsCount,
      placementScore,
      recommendedJobs,
      recentActivity,
      roadmapProgress,
      targetRole: user.domain,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
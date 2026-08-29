const User = require("../models/User");
const Resume = require("../models/Resume");
const getRequiredSkills = require("../utils/roleSkills");
const JOBS = require("../utils/jobsData");

exports.getSkillGap = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 });

    const requiredSkills = getRequiredSkills(user.domain);
    const userSkills = (resume?.skillsFound || []).map((s) => s.toLowerCase().trim());
    const resumeLevel = resume ? resume.atsScore : 0;

    const yourSkills = userSkills.map((skill) => ({
      name: skill.charAt(0).toUpperCase() + skill.slice(1),
      level: resumeLevel,
    }));

    const missingSkills = requiredSkills.filter((skill) => !userSkills.includes(skill));

    // Calculate real market demand: % of jobs that require this skill
    const skillsRequired = missingSkills.slice(0, 6).map((skill) => {
      const jobsNeedingSkill = JOBS.filter((job) => job.requiredSkills.includes(skill)).length;
      const demandPercent = JOBS.length ? Math.round((jobsNeedingSkill / JOBS.length) * 100) : 0;
      return {
        name: skill.charAt(0).toUpperCase() + skill.slice(1),
        level: demandPercent,
      };
    });

    let recommendation;
    if (!resume) {
      recommendation = "Upload your resume so we can detect your current skills and give you personalized recommendations.";
    } else if (missingSkills.length === 0) {
      recommendation = `Great! You already have most of the key skills for ${user.domain}. Focus on building real projects to showcase them.`;
    } else {
      const sortedByDemand = [...skillsRequired].sort((a, b) => b.level - a.level);
      recommendation = `Focus on high-priority skills to increase your chances of getting hired. Start with ${sortedByDemand
        .slice(0, 2)
        .map((s) => s.name)
        .join(" and ")} — they appear most frequently in job listings for ${user.domain}.`;
    }

    res.status(200).json({
      targetRole: user.domain,
      yourSkills,
      skillsRequired,
      recommendation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
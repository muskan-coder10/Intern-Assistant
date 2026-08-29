const User = require("../models/User");
const Resume = require("../models/Resume");
const getRequiredSkills = require("../utils/roleSkills");

exports.getRoadmap = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 });

    const requiredSkills = getRequiredSkills(user.domain);
    const userSkills = (resume?.skillsFound || []).map((s) => s.toLowerCase().trim());

    let inProgressAssigned = false;

    const steps = requiredSkills.map((skill, index) => {
      const isKnown = userSkills.includes(skill);
      let status;

      if (isKnown) {
        status = "completed";
      } else if (!inProgressAssigned) {
        status = "in-progress";
        inProgressAssigned = true;
      } else {
        status = "upcoming";
      }

      return {
        week: `Week ${index + 1}`,
        title: skill.charAt(0).toUpperCase() + skill.slice(1),
        status,
      };
    });

    const completedCount = steps.filter((s) => s.status === "completed").length;
    const progressPercent = Math.round((completedCount / steps.length) * 100);

    res.status(200).json({
      targetRole: user.domain,
      steps,
      progressPercent,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
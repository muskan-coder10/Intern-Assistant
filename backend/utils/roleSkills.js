const ROLE_SKILLS = {
  "frontend developer": ["html", "css", "javascript", "react", "typescript", "next.js", "tailwind", "redux", "testing"],
  "backend developer": ["node.js", "express", "mongodb", "sql", "rest api", "docker", "authentication", "testing"],
  "full stack developer": ["html", "css", "javascript", "react", "node.js", "express", "mongodb", "sql", "rest api"],
  "data analyst": ["python", "sql", "excel", "power bi", "tableau", "statistics", "pandas"],
  "software developer": ["java", "python", "data structures", "algorithms", "sql", "git", "oop"],
};

function getRequiredSkills(role) {
  const key = role?.toLowerCase().trim();
  return ROLE_SKILLS[key] || ROLE_SKILLS["frontend developer"];
}

module.exports = getRequiredSkills;
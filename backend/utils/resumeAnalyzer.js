const fs = require("fs");
const pdfParse = require("pdf-parse");

const SKILL_KEYWORDS = [
  "javascript", "react", "node.js", "nodejs", "html", "css", "mongodb",
  "express", "python", "java", "sql", "typescript", "next.js", "redux",
  "git", "rest api", "tailwind", "bootstrap", "c++", "django", "flask",
];

async function analyzeResume(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  const text = data.text.toLowerCase();

  // 1. Find skills mentioned in the resume
  const skillsFound = SKILL_KEYWORDS.filter((skill) => text.includes(skill)).map(
    (s) => s.charAt(0).toUpperCase() + s.slice(1)
  );

  // 2. Check important sections
  const hasEducation = /education|b\.tech|bachelor|degree|university|college/.test(text);
  const hasProjects = /project/.test(text);
  const hasExperience = /experience|internship|worked at/.test(text);
  const hasContact = /email|phone|linkedin/.test(text);

  // 3. Build strengths & improvements based on what's found
  const strengths = [];
  const improvements = [];

  if (hasEducation) strengths.push("Education details present");
  else improvements.push("Add your education details");

  if (hasProjects) strengths.push("Good project experience");
  else improvements.push("Add project descriptions");

  if (hasExperience) strengths.push("Relevant experience mentioned");
  else improvements.push("Add work/internship experience");

  if (skillsFound.length >= 4) strengths.push("Strong technical skill set");
  else improvements.push("Add more relevant technical keywords");

  if (hasContact) strengths.push("Contact details present");
  else improvements.push("Add contact information (email, phone, LinkedIn)");

  if (!/\d+%|\d+ users|\d+ projects|increased|reduced|improved/.test(text)) {
    improvements.push("Include measurable results (e.g. 'improved performance by 20%')");
  } else {
    strengths.push("Uses measurable achievements");
  }

  // 4. Calculate ATS score out of 100
  let score = 40; // base score
  score += skillsFound.length * 5;
  if (hasEducation) score += 10;
  if (hasProjects) score += 10;
  if (hasExperience) score += 10;
  if (hasContact) score += 5;
  score = Math.min(score, 100);

  const suggestions = [
    ...(improvements.length > 0 ? improvements.slice(0, 3) : ["Your resume looks solid overall!"]),
  ];

  return {
    atsScore: score,
    strengths: strengths.length ? strengths : ["Resume uploaded successfully"],
    improvements: improvements.length ? improvements : ["No major issues found"],
    skillsFound: skillsFound.length ? skillsFound : ["No common skills detected"],
    suggestions,
  };
}

module.exports = analyzeResume;
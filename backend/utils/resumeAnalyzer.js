const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const SKILL_KEYWORDS = [
  "javascript", "react", "node.js", "nodejs", "html", "css", "mongodb",
  "express", "python", "java", "sql", "typescript", "next.js", "redux",
  "git", "rest api", "tailwind", "bootstrap", "c++", "django", "flask",
];

async function extractText(filePath) {
  if (filePath.toLowerCase().endsWith(".docx")) {
    return (await mammoth.extractRawText({ path: filePath })).value;
  }
  return (await pdfParse(fs.readFileSync(filePath))).text;
}

// poora word match ho: "java" ko "javascript" mein count mat karo
function hasWord(text, word) {
  const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9+])${safe}($|[^a-z0-9+])`).test(text);
}

async function analyzeResume(filePath) {
  const text = (await extractText(filePath)).toLowerCase();

  // 1. Skills
  const found = SKILL_KEYWORDS.filter((skill) => hasWord(text, skill));
  const unique = [...new Set(found.map((s) => (s === "nodejs" ? "node.js" : s)))];
  const skillsFound = unique.map((s) => s.charAt(0).toUpperCase() + s.slice(1));

  // 2. Sections
  const hasEducation = /education|b\.tech|bachelor|degree|university|college/.test(text);
  const hasProjects = /project/.test(text);
  const hasExperience = /experience|internship|worked at/.test(text);
  const hasContact = /email|phone|linkedin|@/.test(text);

  // 3. Strengths & improvements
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

  const measurable = (text.match(/\d+(\.\d+)?\s*%|\d+\+?\s*(users|projects|clients)/g) || []).length;
  if (measurable === 0) {
    improvements.push("Include measurable results (e.g. 'improved performance by 20%')");
  } else {
    strengths.push("Uses measurable achievements");
  }

  // 4. ATS score out of 100
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  let score = 0;
  score += Math.min(skillsFound.length, 12) * 2.5; // max 30
  if (hasEducation) score += 10;
  if (hasProjects) score += 10;
  if (hasExperience) score += 10;
  if (/[\w.+-]+@[\w-]+\.\w+/.test(text)) score += 5;
  if (/(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/.test(text)) score += 5;
  if (/linkedin|github/.test(text)) score += 5;
  score += Math.min(measurable, 5) * 3; // max 15
  if (wordCount >= 250 && wordCount <= 800) score += 10;
  else improvements.push("Keep resume length between 250 and 800 words");
  score = Math.round(score);

  const suggestions = improvements.length
    ? improvements.slice(0, 3)
    : ["Your resume looks solid overall!"];

  return {
    atsScore: score,
    strengths: strengths.length ? strengths : ["Resume uploaded successfully"],
    improvements: improvements.length ? improvements : ["No major issues found"],
    skillsFound: skillsFound.length ? skillsFound : ["No common skills detected"],
    suggestions,
  };
}

module.exports = analyzeResume;
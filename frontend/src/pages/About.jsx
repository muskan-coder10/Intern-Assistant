import PublicPage from "../components/layout/PublicPage";

const POINTS = [
  ["Resume Analysis", "Resume upload karke skills aur sudhaar ke points dekho."],
  ["Skill Gap & Roadmap", "Target role ke liye kaunsi skills baaki hain, aur unhe kis order mein seekhein."],
  ["Jobs", "Internship aur placement opportunities ek jagah."],
  ["Mock Interview", "Interview ki practice karo aur feedback pao."],
];

export default function About() {
  return (
    <PublicPage
      title="About InternAI"
      subtitle="Students ke liye AI internship aur placement assistant."
    >
      {POINTS.map(([title, text]) => (
        <div className="pp-card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </PublicPage>
  );
}
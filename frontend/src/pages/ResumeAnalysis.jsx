import { useEffect, useState } from "react";
import ResumeUpload from "../components/resume/ResumeUpload";
import ATSScoreCard from "../components/resume/ATSScoreCard";
import StrengthsCard from "../components/resume/StrengthsCard";
import AreasToImproveCard from "../components/resume/AreasToImproveCard";
import SkillsFoundCard from "../components/resume/SkillsFoundCard";
import ProfileSummaryCard from "../components/resume/ProfileSummaryCard";
import SuggestionsCard from "../components/resume/SuggestionsCard";
import { getMyResume } from "../services/resumeService";
import { useAuth } from "../context/AuthContext";

function ResumeAnalysis() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchResume = async () => {
    try {
      const data = await getMyResume();
      setResume(data);
    } catch  {
      setResume(null);
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchResume();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Resume Analysis</h2>

      <ResumeUpload onUploadSuccess={(data) => setResume(data)} />

      {resume ? (
        <>
          <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
            <div style={{ width: "220px" }}>
              <ATSScoreCard score={resume.atsScore} />
            </div>
            <div style={{ flex: 1 }}>
              <StrengthsCard strengths={resume.strengths} />
            </div>
            <div style={{ flex: 1 }}>
              <AreasToImproveCard improvements={resume.improvements} />
            </div>
            <div style={{ width: "260px" }}>
              <ProfileSummaryCard user={user} />
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
            <div style={{ flex: 1 }}>
              <SkillsFoundCard skills={resume.skillsFound} />
            </div>
            <div style={{ flex: 1 }}>
              <SuggestionsCard suggestions={resume.suggestions} />
            </div>
          </div>
        </>
      ) : (
        <p style={{ marginTop: "20px", color: "#a1a1aa" }}>
          No resume uploaded yet. Upload one above to see your analysis.
        </p>
      )}
    </div>
  );
}

export default ResumeAnalysis;
import { useEffect, useState } from "react";
import RoleSelector from "../components/skillgap/RoleSelector";
import YourSkillsList from "../components/skillgap/YourSkillsList";
import SkillsRequiredList from "../components/skillgap/SkillsRequiredList";
import AIRecommendationCard from "../components/skillgap/AIRecommendationCard";
import { getSkillGap } from "../services/skillService";

function SkillGap() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getSkillGap();
        setData(result);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>Could not load skill gap data.</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Skill Gap Analysis</h2>
      <RoleSelector role={data.targetRole} />
      <div style={{ display: "flex", gap: "16px" }}>
        <div style={{ flex: 1 }}>
          <YourSkillsList skills={data.yourSkills} />
        </div>
        <div style={{ flex: 1 }}>
          <SkillsRequiredList skills={data.skillsRequired} />
        </div>
      </div>
      <div style={{ marginTop: "16px" }}>
        <AIRecommendationCard recommendation={data.recommendation} />
      </div>
    </div>
  );
}

export default SkillGap;
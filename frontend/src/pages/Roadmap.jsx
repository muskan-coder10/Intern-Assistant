import { useEffect, useState } from "react";
import RoadmapTimeline from "../components/roadmap/RoadmapTimeline";
import { getRoadmap } from "../services/roadmapService";

function Roadmap() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getRoadmap();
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
  if (!data) return <p>Could not load roadmap.</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "6px" }}>My Roadmap</h2>
      <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "16px" }}>
        Personalized for {data.targetRole} • {data.progressPercent}% Complete
      </p>
      <RoadmapTimeline steps={data.steps} />
    </div>
  );
}

export default Roadmap;
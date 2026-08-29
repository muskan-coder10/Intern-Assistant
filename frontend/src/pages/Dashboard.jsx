import { useEffect, useState } from "react";
import StatsRow from "../components/dashboard/StatsRow";
import ScoreCard from "../components/dashboard/ScoreCard";
import RecommendedJobs from "../components/dashboard/RecommendedJobs";
import RecentActivity from "../components/dashboard/RecentActivity";
import RoadmapProgress from "../components/dashboard/RoadmapProgress";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Dashboard() {
  const greeting = getGreeting();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!stats) return <p>Could not load dashboard data.</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>
        {greeting}, {user?.name} 👋
      </h2>
      <StatsRow
        resumeScore={stats.resumeScore}
        jobsMatched={stats.jobsMatched}
        skillsLearned={stats.skillsLearned}
        applications={stats.applications}
      />

      <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
        <div style={{ width: "300px" }}>
          <ScoreCard score={stats.placementScore} />
        </div>
        <div style={{ flex: 1 }}>
          <RecommendedJobs jobs={stats.recommendedJobs} />
        </div>
        <div style={{ flex: 1 }}>
          <RecentActivity activities={stats.recentActivity} />
        </div>
      </div>

      <div style={{ marginTop: "16px" }}>
        <RoadmapProgress progress={stats.roadmapProgress} targetRole={stats.targetRole} />
      </div>
    </div>
  );
}

export default Dashboard;
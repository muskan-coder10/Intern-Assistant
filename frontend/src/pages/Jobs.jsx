import { useEffect, useState } from "react";
import JobCard from "../components/jobs/JobCard";
import { getJobs } from "../services/jobService";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
      } catch {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Jobs For You</h2>
      {jobs.length === 0 ? (
        <p style={{ color: "#a1a1aa" }}>No jobs found. Upload your resume to get personalized matches.</p>
      ) : (
        jobs.map((job) => <JobCard key={job.title} {...job} />)
      )}
    </div>
  );
}

export default Jobs;
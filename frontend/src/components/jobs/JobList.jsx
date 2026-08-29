import JobCard from "./JobCard";

const jobs = [
  { title: "Frontend Developer Intern", company: "TechNova Solutions", location: "Bangalore", match: "87%", tags: ["React", "JavaScript", "CSS"] },
  { title: "Full Stack Developer Intern", company: "Appfusion", location: "Hyderabad", match: "80%", tags: ["Node.js", "React", "MongoDB"] },
  { title: "Software Development Intern", company: "InnovateX", location: "Pune", match: "74%", tags: ["Java", "SQL"] },
];

function JobList() {
  return (
    <div>
      {jobs.map((job) => (
        <JobCard key={job.title} {...job} />
      ))}
    </div>
  );
}

export default JobList;
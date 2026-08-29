import RoadmapStepCard from "./RoadmapStepCard";

function RoadmapTimeline({ steps }) {
  return (
    <div>
      {steps.map((step) => (
        <RoadmapStepCard key={step.title} {...step} />
      ))}
    </div>
  );
}

export default RoadmapTimeline;
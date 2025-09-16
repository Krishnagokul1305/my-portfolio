import SectionHeader from "../_components/SectionHeader";

function SkillSection() {
  return (
    <div className="min-h-[100vh]">
      <SectionHeader
        title="Skills"
        number="003"
        heading={"Skills."}
        description={
          "Full-stack skills honed through 2+ years of building, learning, and delivering real projects — from concept to deployment."
        }
      />
    </div>
  );
}

export default SkillSection;

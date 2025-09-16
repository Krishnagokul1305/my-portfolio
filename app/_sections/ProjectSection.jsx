import ButtonWithArrow from "../_components/ButtonWithArrow";
import NumberCounter from "../_components/NumberCounter";
import ProjectCard from "../_components/ProjectCard";
import SectionHeader from "../_components/SectionHeader";

function ProjectSection() {
  const projects = [
    {
      id: 3,
      title: "Natours",
      category: "MERN",
      year: "2024",
      description:
        "NATOURS is a full-stack tour booking platform built with the MERN stack. It lets users seamlessly book, and review tours, with features like secure authentication, user and tour management",
      image: "/natours.jpg",
      logo: "/natours-logo.png",
    },
    {
      id: 1,
      title: "V-Prayukti",
      category: "React",
      year: "2025",
      description:
        "V Prayukti is an event management platform designed to simplify and enhance the entire event experience. From exploring upcoming events to hassle-free registration, it serves as a one-stop solution.",
      image: "/vprayukti.jpeg",
      logo: "/natours-logo.png",
    },
    {
      id: 2,
      title: "CollabSphere",
      category: "NextJs",
      year: "2024",
      description:
        "CollabSphere is a full-stack project management platform that helps teams collaborate efficiently by creating projects, assigning tasks, managing to-do lists, and sharing updates—all in a clean, intuitive UI.",
      image: "/collabsphere.jpg",
      logo: "/natours-logo.png",
    },
  ];
  return (
    <div className="space-y-16">
      <SectionHeader
        number="002"
        title="Projects"
        heading="Projects."
        description="Real creativity. Tangible results. Discover how we've elevated brands through design and development."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 md:border md:gap-0 gap-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        <a
          href="https://github.com/Krishnagokul1305"
          target="_blank"
          className="border"
        >
          <div className="p-5 flex flex-col h-full justify-between group relative overflow-hidden cursor-pointer">
            <div className="md:p-5 flex flex-col gap-2 justify-between group relative overflow-hidden cursor-pointer mb-24">
              <div className="relative w-fit text-3xl md:text-6xl">
                <NumberCounter className="font-bold" />
                <span className="absolute -top-3 -right-5 md:-right-8 text-3xl md:text-5xl text-primary">
                  +
                </span>
              </div>
              <div className="text-white md:text-4xl text-lg mb-6">
                <span className="relative inline-block">
                  projects
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-gray-300 transition-all duration-500 group-hover:w-full"></span>
                </span>{" "}
                showcasing
                <br /> my learning journey,{" "}
                <span className="text-gray-400">creativity</span>, and{" "}
                <span className="text-gray-400">problem-solving skills</span>.
              </div>
            </div>
            <ButtonWithArrow className={"py-7"}>View All</ButtonWithArrow>
          </div>
        </a>
      </div>
    </div>
  );
}

export default ProjectSection;

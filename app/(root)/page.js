import Footer from "../_components/Footer";
import SmoothScroll from "../_components/SmoothScroll";
import AboutSection from "../_sections/AboutSection";
import ContactSection from "../_sections/ContactSection";
import ExperienceSection from "../_sections/ExperienceSection";
import HeroSection from "../_sections/HeroSection";
import ProjectSection from "../_sections/ProjectSection";
import SkillSection from "../_sections/SkillSection";

function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen">
        <div className="mx-auto md:space-y-20 space-y-16 py-8 md:px-8 px-5">
          <HeroSection />
          <AboutSection />
          <ProjectSection />
          {/* <ExperienceSection /> */}
          <SkillSection />
        </div>
        <ContactSection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}

export default Home;

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { DeveloperTerminal } from "@/components/DeveloperTerminal";
import { SkillsSection } from "@/components/SkillsSection";
import { LearningJourneySection } from "@/components/LearningJourneySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { EducationSection } from "@/components/EducationSection";
import { HackathonsSection } from "@/components/HackathonsSection";
import { ProblemSolvingSection } from "@/components/ProblemSolvingSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DeveloperTerminal />
        <SkillsSection />
        <LearningJourneySection />
        <ProjectsSection />
        <CertificatesSection />
        <EducationSection />
        <HackathonsSection />
        <ProblemSolvingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

import { Persona } from "@/lib/data";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { EducationSection } from "@/components/EducationSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ProgressRail } from "@/components/ProgressRail";
import { RoleSync } from "@/components/RoleSync";

export function PortfolioPage({ role }: { role?: Persona }) {
  return (
    <main className="relative flex flex-col" style={{ background: "#0a0b0d", minHeight: "100vh" }}>
      {role && <RoleSync role={role} />}
      <AmbientBackground />
      <Nav />
      <ProgressRail />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <EducationSection />
      <Contact />
      <Footer />
    </main>
  );
}

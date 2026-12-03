import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Hackathons } from "@/components/sections/Hackathons";
import { Certificates } from "@/components/sections/Certificates";
import { NeuralBackground } from "@/components/ui/NeuralBackground";
import { ScrollingRobot } from "@/components/ui/ScrollingRobot";

export default function Portfolio() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground relative">
      <NeuralBackground />
      <ScrollingRobot />
      <Navbar />
      <main className="relative z-10 w-full">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Hackathons />
        <Certificates />
      </main>

      <Footer />
    </div>
  );
}

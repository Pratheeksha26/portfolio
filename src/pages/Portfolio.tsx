import { useEffect } from "react";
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
  useEffect(() => {
    // Add dark mode depending on system preference to handle the custom styles we set in CSS
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // document.documentElement.classList.add('dark');
      // For this specific design, we will stick to the light/clean theme by default 
      // as specified in the css, but this allows easy toggling if needed.
    }
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground relative">
      <div className="fixed inset-0 bg-background -z-20" /> {/* Explicit background layer */}
      <NeuralBackground />
      <ScrollingRobot />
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

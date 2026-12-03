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
import { Contact } from "@/components/sections/Contact";

export default function Portfolio() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground relative">
      <Navbar />
      <main id="main-content" className="relative z-10 w-full">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Hackathons />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

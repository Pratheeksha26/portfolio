import { useEffect, useState, useSyncExternalStore } from "react";
import { Footer } from "@/components/layout/Footer";
import { stageState, subscribeStageState } from "@/lib/stageState";
import { About } from "./About";
import { CertificatesSection } from "./CertificatesSection";
import { ContactSection } from "./ContactSection";
import { EducationSection } from "./EducationSection";
import { ExperienceSection } from "./ExperienceSection";
import { HackathonsSection } from "./HackathonsSection";
import { Hero } from "./Hero";
import { Manifesto } from "./Manifesto";
import { PortfolioLoader } from "./PortfolioLoader";
import { ProjectsSection } from "./ProjectsSection";
import { ScrollHud } from "./ScrollHud";
import { SkillsSection } from "./SkillsSection";
import { CustomCursor } from "./CustomCursor";

export function HomeContent() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const robotBroken = useSyncExternalStore(
    subscribeStageState,
    () => stageState.robotBroken,
    () => false,
  );

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setHeadlineIndex((index) => (index + 1) % 3);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const headlines = ["LLM apps", "RAG pipelines", "ML models"];
  const manifestoText =
    "I don't stop at training models. I take them apart, test every piece, and put them back together as software people can actually use.";
  const includeProjectDetails =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("view") === "plain";

  return (
    <div className="portfolio-shell">
      <div className="portfolio-moon" aria-hidden="true" />
      <PortfolioLoader />
      <CustomCursor />
      <ScrollHud />
      <main className="portfolio-main">
        <Hero headline={headlines[headlineIndex]} robotBroken={robotBroken} />
        <About />
        <Manifesto manifestoText={manifestoText} />
        <ProjectsSection includeProjectDetails={includeProjectDetails} />
        <ExperienceSection includeProjectDetails={includeProjectDetails} />
        <SkillsSection includeProjectDetails={includeProjectDetails} />
        <EducationSection />
        <HackathonsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

import { lazy, useEffect, useState, useSyncExternalStore } from "react";
import { Footer } from "@/components/layout/Footer";
import { stageState, subscribeStageState } from "@/lib/stageState";
import { About } from "./About";
import { DeferredSection } from "./DeferredSection";
import { EducationSection } from "./EducationSection";
import { ExperienceSection } from "./ExperienceSection";
import { Hero } from "./Hero";
import { Manifesto } from "./Manifesto";
import { ProjectsSection } from "./ProjectsSection";
import { ScrollHud } from "./ScrollHud";

const LazySkillsSection = lazy(() =>
  import("./SkillsSection").then((module) => ({
    default: module.SkillsSection,
  })),
);
const LazyHackathonsSection = lazy(() =>
  import("./HackathonsSection").then((module) => ({
    default: module.HackathonsSection,
  })),
);
const LazyCertificatesSection = lazy(() =>
  import("./CertificatesSection").then((module) => ({
    default: module.CertificatesSection,
  })),
);
const LazyContactSection = lazy(() =>
  import("./ContactSection").then((module) => ({
    default: module.ContactSection,
  })),
);

export function HomeContent() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const robotBroken = useSyncExternalStore(
    subscribeStageState,
    () => stageState.robotBroken,
    () => false,
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );

    const observeReveals = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(".reveal").forEach((element) => {
        observer.observe(element);
      });
    };
    observeReveals(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches(".reveal")) observer.observe(node);
            observeReveals(node);
          }
        });
      }
      scheduleSectionUpdate();
    });
    const main = document.querySelector(".portfolio-main");
    if (main) mutations.observe(main, { childList: true, subtree: true });

    let frame = 0;
    const updateSections = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const startY = vh * 0.94;
      const endY = vh * 0.28;
      const span = Math.max(startY - endY, 1);

      document
        .querySelectorAll<HTMLElement>("[data-portfolio-section]")
        .forEach((section) => {
          const top = section.getBoundingClientRect().top;
          const raw = Math.min(Math.max((startY - top) / span, 0), 1);
          const smooth = raw * raw * (3 - 2 * raw);
          section.style.setProperty("--sec-p", smooth.toFixed(4));
          section.style.setProperty("--sec-inv", (1 - smooth).toFixed(4));
        });
    };

    const scheduleSectionUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateSections);
    };

    updateSections();
    window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleSectionUpdate, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSectionUpdate);
      window.removeEventListener("resize", scheduleSectionUpdate);
      observer.disconnect();
      mutations.disconnect();
    };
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
      <ScrollHud />
      <main className="portfolio-main">
        <Hero headline={headlines[headlineIndex]} robotBroken={robotBroken} />
        <About />
        <Manifesto manifestoText={manifestoText} />
        <ProjectsSection includeProjectDetails={includeProjectDetails} />
        <ExperienceSection includeProjectDetails={includeProjectDetails} />
        <DeferredSection
          id="skills"
          label="Skills"
          eager={includeProjectDetails}
        >
          <LazySkillsSection includeProjectDetails={includeProjectDetails} />
        </DeferredSection>
        <EducationSection />
        <DeferredSection
          id="hackathons"
          label="Hackathons"
          eager={includeProjectDetails}
        >
          <LazyHackathonsSection />
        </DeferredSection>
        <DeferredSection
          id="certificates"
          label="Certificates"
          eager={includeProjectDetails}
        >
          <LazyCertificatesSection />
        </DeferredSection>
        <DeferredSection
          id="contact"
          label="Contact"
          eager={includeProjectDetails}
        >
          <LazyContactSection />
        </DeferredSection>
      </main>
      <Footer />
    </div>
  );
}

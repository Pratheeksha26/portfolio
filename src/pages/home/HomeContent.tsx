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
    const slideSelector =
      "#about, #experience, #skills, #education, #hackathons, #certificates, #contact";
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const getSections = () =>
      Array.from(document.querySelectorAll<HTMLElement>(slideSelector));

    if (prefersReduced) {
      getSections().forEach((el) => {
        el.style.setProperty("--sec-p", "1");
        el.style.setProperty("--sec-inv", "0");
      });
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const startY = vh * 0.96;
      const endY = vh * 0.28;
      const span = Math.max(startY - endY, 1);

      getSections().forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const raw = Math.min(Math.max((startY - top) / span, 0), 1);
        // Smoothstep easing for silky scroll-linked glide
        const smooth = raw * raw * (3 - 2 * raw);
        el.style.setProperty("--sec-p", smooth.toFixed(4));
        el.style.setProperty("--sec-inv", (1 - smooth).toFixed(4));
      });
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const main = document.querySelector(".portfolio-main");
    const mutations = new MutationObserver(() => schedule());
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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

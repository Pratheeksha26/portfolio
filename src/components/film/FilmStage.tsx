import { useEffect, useRef, useState } from "react";
import { ChapterIndicator } from "./ChapterIndicator";
import { Slide } from "./Slide";
import {
  AboutScene,
  CertificatesScene,
  ContactScene,
  EducationScene,
  ExperienceScene,
  HackathonsScene,
  HeroScene,
  ProjectScene,
  SkillsScene,
} from "./SlideScenes";
import { PROJECTS } from "@/data/projects";
import { PixelTransition } from "./PixelTransition";
import type { TransitionName } from "./transitions";
import { useFilmProgress, SEGMENT_NAMES } from "./useFilmProgress";
import { useSlideNavigation } from "./useSlideNavigation";

const STORY_LABELS = [
  "Hero",
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Education",
  "Hackathons",
  "Certificates",
  "Contact",
];

const TRANSITIONS: TransitionName[] = [
  "zoom-through",
  "parallax-slide",
  "pixel-shatter",
  "curtain-rise",
  "pull-back",
  "split-doors",
  "iris",
  "uncover",
];

export function FilmStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [introVisible, setIntroVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem("film-intro-seen") !== "true";
    } catch {
      return true;
    }
  });
  const progress = useFilmProgress(containerRef);
  const { jumpToSegment } = useSlideNavigation(containerRef);
  const activeIndex = progress.index;
  const pixelTransitionActive = activeIndex === 3 || (progress.position > 2 && progress.position < 3);

  useEffect(() => {
    if (!introVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroVisible(false);
      try { window.sessionStorage.setItem("film-intro-seen", "true"); } catch {}
      return;
    }
    const timer = window.setTimeout(() => {
      setIntroVisible(false);
      try { window.sessionStorage.setItem("film-intro-seen", "true"); } catch {}
    }, 900);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    const name = SEGMENT_NAMES[activeIndex];
    if (window.location.hash !== `#${name}`) {
      window.history.replaceState(null, "", `#${name}`);
    }

    const section = document.querySelector<HTMLElement>(`[data-film-index="${activeIndex}"]`);
    section?.focus({ preventScroll: true });
  }, [activeIndex]);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const maxScroll = Math.max(containerRef.current!.offsetHeight - window.innerHeight, 1);
        const segment = Math.round(progress.position);
        const target = (segment / 8) * maxScroll;
        if (Math.abs(window.scrollY - target) > 48) {
          window.scrollTo({ top: target, behavior: "smooth" });
        }
      }, 220);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [progress.position]);

  const sceneForSegment = (segment: number) => {
    switch (segment) {
      case 0:
        return <HeroScene onNext={() => jumpToSegment(1)} />;
      case 1:
        return <AboutScene />;
      case 2:
        {
          const projectIndex = progress.projectIndex;
          const project = PROJECTS[projectIndex];
          return (
            <ProjectScene
              project={project}
              index={projectIndex}
              onNext={() => jumpToSegment(2, Math.min(projectIndex + 1, PROJECTS.length - 1))}
              onPrevious={() => jumpToSegment(2, Math.max(projectIndex - 1, 0))}
            />
          );
        }
      case 3:
        return <ExperienceScene />;
      case 4:
        return <SkillsScene />;
      case 5:
        return <EducationScene />;
      case 6:
        return <HackathonsScene />;
      case 7:
        return <CertificatesScene />;
      case 8:
        return <ContactScene onBackToStart={() => jumpToSegment(0)} />;
      default:
        return null;
    }
  };

  const mountedSegments = new Set<number>();
  for (let index = Math.max(0, activeIndex - 1); index <= Math.min(8, activeIndex + 1); index += 1) {
    mountedSegments.add(index);
  }

  return (
    <div ref={containerRef} className="relative h-[2200vh]" data-film-container>
      {introVisible && (
        <button
          type="button"
          onClick={() => setIntroVisible(false)}
          className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center bg-background text-left"
          aria-label="Skip opening sequence"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">A portfolio in nine scenes</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">From curiosity to systems that work.</p>
          </div>
        </button>
      )}
      <div className="sticky top-0 h-[100svh] overflow-hidden" aria-live="polite">
        <p className="sr-only" aria-live="polite">
          Chapter {progress.chapterIndex + 1} of 9: {STORY_LABELS[progress.chapterIndex]}
        </p>
        <div className="pointer-events-none absolute inset-0 z-[2] film-vignette" />
        <div className="pointer-events-none absolute inset-0 z-[3] film-grain" />
        <PixelTransition active={pixelTransitionActive} />
        {Array.from(mountedSegments).map((segment) => (
          <Slide
            key={segment}
            segment={segment}
            activeIndex={activeIndex}
            position={progress.position}
            transition={TRANSITIONS[activeIndex] ?? "vertical-slide"}
            ariaLabel={`Chapter ${String(progress.chapterIndex).padStart(2, "0")}`}
          >
            <div tabIndex={-1} data-film-index={segment} className="h-full">
              {sceneForSegment(segment)}
            </div>
          </Slide>
        ))}
        <ChapterIndicator chapterIndex={progress.chapterIndex} />
        {activeIndex === 2 && (
          <div className="fixed bottom-6 right-6 z-40 hidden font-mono text-xs text-primary sm:block">
            04 — The Work · {String(progress.projectIndex + 1).padStart(2, "0")} / 07
          </div>
        )}
      </div>
    </div>
  );
}

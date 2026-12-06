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
  MoreProjectsScene,
  ProjectScene,
  SkillsScene,
} from "./SlideScenes";
import type { TransitionName } from "./transitions";
import { useFilmProgress, SEGMENT_NAMES } from "./useFilmProgress";
import { useSlideNavigation } from "./useSlideNavigation";
import {
  FEATURED_PROJECT_COUNT,
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  PROJECT_BEAT_COUNT,
  PROJECT_TRANSITIONS,
  STORY_RUNWAY_TOTAL,
  STORY_SLIDES,
  getStoryTransitionState,
} from "@/story/slides";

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
  const transitionState = getStoryTransitionState(progress.position);
  const transition: TransitionName =
    activeIndex === 2
      ? PROJECT_TRANSITIONS[progress.projectIndex]
      : STORY_SLIDES[activeIndex]?.transition ?? "vertical-slide";
  const isSingleBeat =
    transitionState.from.slideIndex === transitionState.to.slideIndex &&
    transitionState.from.beatIndex === transitionState.to.beatIndex;
  const stableBeat =
    isSingleBeat || transitionState.progress <= 0.01
      ? transitionState.from
      : transitionState.progress >= 0.99
        ? transitionState.to
        : null;
  const panels = isSingleBeat
    ? [
        {
          beat: transitionState.from,
          phase: "stable" as const,
          interactive: true,
        },
      ]
    : [
        {
          beat: transitionState.from,
          phase: "from" as const,
          interactive: transitionState.progress < 0.5,
        },
        {
          beat: transitionState.to,
          phase: "to" as const,
          interactive: transitionState.progress >= 0.5,
        },
      ];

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

    const projectBeat =
      activeIndex === 2 ? `[data-film-beat="${progress.projectIndex}"]` : "";
    const section = document.querySelector<HTMLElement>(
      `[data-film-index="${activeIndex}"]${projectBeat}`
    );
    section?.focus({ preventScroll: true });
  }, [activeIndex, progress.projectIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncMobileScrollTargets = () => {
      const isMobile = window.matchMedia("(max-width: 639px)").matches;
      container.querySelectorAll<HTMLElement>(".film-grid").forEach((grid) => {
        const isStable = grid.closest("[data-film-stable='true']") !== null;
        const canScroll = isMobile && isStable;
        grid.toggleAttribute("data-film-scrollable", canScroll);
        grid.toggleAttribute(
          "data-lenis-prevent",
          canScroll && grid.scrollHeight > grid.clientHeight + 1
        );
      });
    };

    syncMobileScrollTargets();
    const observer = new MutationObserver(syncMobileScrollTargets);
    observer.observe(container, {
      attributes: true,
      attributeFilter: ["data-film-stable"],
      childList: true,
      subtree: true,
    });
    window.addEventListener("resize", syncMobileScrollTargets, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncMobileScrollTargets);
    };
  }, []);

  const sceneForSegment = (segment: number, beatIndex: number) => {
    switch (segment) {
      case 0:
        return <HeroScene onNext={() => jumpToSegment(1)} />;
      case 1:
        return <AboutScene />;
      case 2:
        {
          const projectIndex = beatIndex;
          const nextProject = () => {
            if (projectIndex + 1 < PROJECT_BEAT_COUNT) {
              jumpToSegment(2, projectIndex + 1);
            } else {
              jumpToSegment(3);
            }
          };
          const previousProject = () => {
            if (projectIndex > 0) {
              jumpToSegment(2, projectIndex - 1);
            } else {
              jumpToSegment(1);
            }
          };

          if (projectIndex >= FEATURED_PROJECT_COUNT) {
            return (
              <MoreProjectsScene
                projects={OTHER_PROJECTS}
                onNext={() => jumpToSegment(3)}
                onPrevious={previousProject}
              />
            );
          }

          const project = FEATURED_PROJECTS[projectIndex];
          return (
            <ProjectScene
              key={project.slug}
              project={project}
              index={projectIndex}
              onNext={nextProject}
              onPrevious={previousProject}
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

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${(STORY_RUNWAY_TOTAL + 1) * 100}svh` }}
      data-film-container
    >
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
        {panels.map(({ beat, phase, interactive }) => {
          const panelTransition =
            beat.slideIndex === 2
              ? PROJECT_TRANSITIONS[beat.beatIndex]
              : STORY_SLIDES[beat.slideIndex]?.transition ?? transition;
          return (
          <Slide
            key={`${beat.slideIndex}-${beat.beatIndex}`}
            beat={beat}
            transition={panelTransition}
            phase={phase}
            progress={transitionState.progress}
            interactive={interactive}
            ariaLabel={`Chapter ${String(beat.slideIndex).padStart(2, "0")}`}
          >
            <div
              tabIndex={-1}
              data-film-index={beat.slideIndex}
              data-film-beat={beat.beatIndex}
              className="h-full"
              data-film-stable={
                stableBeat &&
                stableBeat.slideIndex === beat.slideIndex &&
                stableBeat.beatIndex === beat.beatIndex
                  ? "true"
                  : undefined
              }
            >
              {sceneForSegment(beat.slideIndex, beat.beatIndex)}
            </div>
          </Slide>
          );
        })}
        <ChapterIndicator chapterIndex={progress.chapterIndex} />
        {activeIndex === 2 && (
          <div className="fixed bottom-6 right-6 z-40 hidden font-mono text-xs text-primary sm:block">
            03 — The Work · {String(progress.projectIndex + 1).padStart(2, "0")} / {PROJECT_BEAT_COUNT}
          </div>
        )}
      </div>
    </div>
  );
}

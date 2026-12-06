import { PROJECTS } from "@/data/projects";

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
export const OTHER_PROJECTS = PROJECTS.filter((project) => !project.featured);
export const FEATURED_PROJECT_COUNT = FEATURED_PROJECTS.length;
export const PROJECT_BEAT_COUNT = FEATURED_PROJECT_COUNT + 1;

export type StorySlideId =
  | "hero"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "education"
  | "hackathons"
  | "certificates"
  | "contact";

export type StoryTransition =
  | "zoom-through"
  | "parallax-slide"
  | "pull-back"
  | "curtain-rise"
  | "split-doors"
  | "iris"
  | "vertical-slide"
  | "diagonal-wipe"
  | "uncover"
  | "directional"
  | "circle-wipe"
  | "zoom-out"
  | "card-flip"
  | "corner-reveal"
  | "rise-and-settle"
  | "rotate-in";

export interface StorySlide {
  id: StorySlideId;
  number: number;
  chapter: string;
  label: string;
  runway: number;
  beats?: number;
  transition: StoryTransition;
  robotSide: "left" | "right" | "center";
  robotScale: number;
  robotY: number;
}

export interface StoryBeat {
  slideIndex: number;
  beatIndex: number;
  center: number;
}

export const STORY_SLIDES: StorySlide[] = [
  { id: "hero", number: 1, chapter: "Boot", label: "Hero", runway: 2, transition: "zoom-through", robotSide: "right", robotScale: 1.08, robotY: 0 },
  { id: "about", number: 2, chapter: "Origin", label: "About", runway: 2.4, transition: "parallax-slide", robotSide: "left", robotScale: 0.88, robotY: 0.08 },
  { id: "projects", number: 3, chapter: "The work", label: "Projects", runway: 8, beats: PROJECT_BEAT_COUNT, transition: "pull-back", robotSide: "right", robotScale: 0.82, robotY: 0.04 },
  { id: "experience", number: 4, chapter: "In the field", label: "Experience", runway: 2.8, transition: "curtain-rise", robotSide: "right", robotScale: 0.86, robotY: 0 },
  { id: "skills", number: 5, chapter: "Toolkit", label: "Skills", runway: 2.8, transition: "split-doors", robotSide: "right", robotScale: 0.84, robotY: 0.05 },
  { id: "education", number: 6, chapter: "Foundation", label: "Education", runway: 2, transition: "iris", robotSide: "right", robotScale: 0.86, robotY: -0.04 },
  { id: "hackathons", number: 7, chapter: "Under pressure", label: "Hackathons", runway: 2.4, transition: "vertical-slide", robotSide: "left", robotScale: 0.88, robotY: 0.06 },
  { id: "certificates", number: 8, chapter: "Receipts", label: "Certificates", runway: 2.2, transition: "diagonal-wipe", robotSide: "right", robotScale: 0.86, robotY: -0.04 },
  { id: "contact", number: 9, chapter: "Your move", label: "Contact", runway: 1, transition: "uncover", robotSide: "right", robotScale: 0.92, robotY: -0.1 },
];

export const STORY_BEATS: StoryBeat[] = STORY_SLIDES.flatMap(
  (slide, slideIndex) => {
    const beatCount = slide.beats ?? 1;
    return Array.from({ length: beatCount }, (_, beatIndex) => ({
      slideIndex,
      beatIndex,
      center: slideIndex + (beatIndex + 0.5) / beatCount,
    }));
  }
);

export interface StoryTransitionState {
  from: StoryBeat;
  to: StoryBeat;
  progress: number;
}

export function getStoryTransitionState(position: number): StoryTransitionState {
  const first = STORY_BEATS[0];
  const last = STORY_BEATS[STORY_BEATS.length - 1];
  if (position <= first.center) {
    return { from: first, to: first, progress: 1 };
  }

  for (let index = 1; index < STORY_BEATS.length; index += 1) {
    const to = STORY_BEATS[index];
    if (position <= to.center) {
      const from = STORY_BEATS[index - 1];
      return {
        from,
        to,
        progress: (position - from.center) / (to.center - from.center),
      };
    }
  }

  return { from: last, to: last, progress: 1 };
}

export const PROJECT_TRANSITIONS: StoryTransition[] = [
  "pull-back",
  "circle-wipe",
  "zoom-out",
  "card-flip",
];

export const STORY_RUNWAY_TOTAL = STORY_SLIDES.reduce(
  (total, slide) => total + slide.runway,
  0
);

export const STORY_SNAP_POINTS = (() => {
  const points = [0];

  for (const [slideIndex, slide] of STORY_SLIDES.entries()) {
    const beats = slide.beats ?? 1;
    for (let beat = 0; beat < beats; beat += 1) {
      points.push(
        getStoryProgress(slideIndex, (beat + 0.5) / beats)
      );
    }
  }

  points.push(1);
  return points;
})();

const STORY_BOUNDARY_EPSILON = 0.002;

export function getStoryPosition(progress: number): number {
  let remaining = Math.min(Math.max(progress, 0), 1) * STORY_RUNWAY_TOTAL;
  let position = 0;

  for (const slide of STORY_SLIDES) {
    if (remaining < slide.runway - STORY_BOUNDARY_EPSILON) {
      return position + remaining / slide.runway;
    }
    remaining = Math.max(remaining - slide.runway, 0);
    position += 1;
  }

  return STORY_SLIDES.length;
}

export function getProjectIndex(position: number): number {
  const projectSlideIndex = STORY_SLIDES.findIndex(
    (slide) => slide.id === "projects"
  );
  const beats = STORY_SLIDES[projectSlideIndex]?.beats ?? 1;
  const localProgress = Math.min(
    Math.max(position - projectSlideIndex, 0),
    1
  );

  return Math.min(
    Math.floor(localProgress * beats + 0.01),
    beats - 1
  );
}

export function getStoryProgress(
  slideIndex: number,
  localProgress = 0.5
): number {
  const safeIndex = Math.min(Math.max(slideIndex, 0), STORY_SLIDES.length - 1);
  const runwayBefore = STORY_SLIDES.slice(0, safeIndex).reduce(
    (total, slide) => total + slide.runway,
    0
  );
  const slide = STORY_SLIDES[safeIndex];

  return (
    (runwayBefore +
      slide.runway * Math.min(Math.max(localProgress, 0), 1)) /
    STORY_RUNWAY_TOTAL
  );
}

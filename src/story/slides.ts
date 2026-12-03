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
  | "pixel-shatter"
  | "curtain-rise"
  | "pull-back"
  | "split-doors"
  | "iris"
  | "uncover";

export interface StorySlide {
  id: StorySlideId;
  number: number;
  chapter: string;
  label: string;
  runway: number;
  transition: StoryTransition;
  robotSide: "left" | "right" | "center";
  robotScale: number;
  robotY: number;
}

export const STORY_SLIDES: StorySlide[] = [
  { id: "hero", number: 1, chapter: "Boot", label: "Hero", runway: 1.2, transition: "zoom-through", robotSide: "right", robotScale: 1.08, robotY: 0 },
  { id: "about", number: 2, chapter: "Origin", label: "About", runway: 1.6, transition: "parallax-slide", robotSide: "left", robotScale: 0.88, robotY: 0.08 },
  { id: "projects", number: 3, chapter: "The work", label: "Projects", runway: 7.2, transition: "pixel-shatter", robotSide: "right", robotScale: 0.82, robotY: 0.04 },
  { id: "experience", number: 4, chapter: "In the field", label: "Experience", runway: 2, transition: "curtain-rise", robotSide: "right", robotScale: 0.86, robotY: 0 },
  { id: "skills", number: 5, chapter: "Toolkit", label: "Skills", runway: 2, transition: "pull-back", robotSide: "right", robotScale: 0.84, robotY: 0.05 },
  { id: "education", number: 6, chapter: "Foundation", label: "Education", runway: 1.2, transition: "split-doors", robotSide: "right", robotScale: 0.86, robotY: -0.04 },
  { id: "hackathons", number: 7, chapter: "Under pressure", label: "Hackathons", runway: 1.6, transition: "iris", robotSide: "left", robotScale: 0.88, robotY: 0.06 },
  { id: "certificates", number: 8, chapter: "Receipts", label: "Certificates", runway: 1.4, transition: "uncover", robotSide: "right", robotScale: 0.86, robotY: -0.04 },
  { id: "contact", number: 9, chapter: "Your move", label: "Contact", runway: 1, transition: "uncover", robotSide: "right", robotScale: 0.92, robotY: -0.1 },
];

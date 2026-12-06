import { type CSSProperties, type ReactNode } from "react";
import type { TransitionName } from "./transitions";
import { incomingStyle } from "./transitions";
import type { StoryBeat } from "@/story/slides";

interface SlideProps {
  beat: StoryBeat;
  transition: TransitionName;
  phase: "from" | "to" | "stable";
  progress: number;
  interactive: boolean;
  children: ReactNode;
  accent?: string;
  ariaLabel: string;
}

export function Slide({
  beat,
  transition,
  phase,
  progress,
  interactive,
  children,
  accent,
  ariaLabel,
}: SlideProps) {
  const transitionProgress =
    phase === "stable" ? 1 : phase === "from" ? 1 - progress : progress;
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isAtHiddenEndpoint =
    (phase === "from" && progress >= 0.99) ||
    (phase === "to" && progress <= 0.01);

  const style: CSSProperties = {
    visibility:
      isAtHiddenEndpoint || (reducedMotion && !interactive)
        ? "hidden"
        : "visible",
    ...(reducedMotion
      ? {}
      : incomingStyle(transition, transitionProgress)),
    pointerEvents: interactive ? "auto" : "none",
    "--slide-accent": accent,
  } as CSSProperties;

  return (
    <section
      aria-label={ariaLabel}
      aria-hidden={!interactive}
      style={style}
      className={`absolute inset-0 z-10 overflow-hidden ${
        beat.slideIndex === 0 || beat.slideIndex === 8
          ? "bg-background/20"
          : "bg-background"
      }`}
    >
      {children}
    </section>
  );
}

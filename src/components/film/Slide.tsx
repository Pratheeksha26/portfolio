import type { CSSProperties, ReactNode } from "react";
import type { TransitionName } from "./transitions";
import { incomingStyle, outgoingStyle } from "./transitions";

interface SlideProps {
  segment: number;
  activeIndex: number;
  position: number;
  transition: TransitionName;
  children: ReactNode;
  accent?: string;
  ariaLabel: string;
}

export function Slide({
  segment,
  activeIndex,
  position,
  transition,
  children,
  accent,
  ariaLabel,
}: SlideProps) {
  let style: CSSProperties = {
    visibility: "hidden",
    pointerEvents: "none",
  };

  if (segment === activeIndex) {
    const local = Math.min(Math.max(position - activeIndex, 0), 1);
    style =
      local > 0
        ? {
            visibility: "visible",
            pointerEvents: local > 0.72 ? "none" : "auto",
            ...outgoingStyle(transition, local),
          }
        : { visibility: "visible", pointerEvents: "auto" };
  } else if (segment === activeIndex + 1) {
    const progress = position - activeIndex;
    style = {
      visibility: "visible",
      pointerEvents: progress > 0.72 ? "auto" : "none",
      ...incomingStyle(transition, progress),
    };
  } else if (segment === activeIndex - 1) {
    const progress = activeIndex - position;
    style = {
      visibility: "visible",
      pointerEvents: "none",
      ...outgoingStyle(transition, progress),
    };
  }

  return (
    <section
      aria-label={ariaLabel}
      aria-hidden={style.visibility !== "visible"}
      style={{ ...style, "--slide-accent": accent } as CSSProperties}
      className="absolute inset-0 z-10 overflow-hidden bg-background"
    >
      {children}
    </section>
  );
}

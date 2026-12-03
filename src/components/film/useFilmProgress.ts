import { useEffect, useRef, useState } from "react";
import { updatePointerMetrics, updateScrollMetrics } from "@/lib/scrollState";

export const SEGMENT_COUNT = 15;
export const SEGMENT_NAMES = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "projects",
  "projects",
  "projects",
  "projects",
  "projects",
  "projects",
  "hackathons",
  "education",
  "certificates",
  "contact",
] as const;

export interface FilmProgress {
  position: number;
  index: number;
  progress: number;
  localProgress: number;
  chapterIndex: number;
  projectIndex: number;
}

export function useFilmProgress(containerRef: React.RefObject<HTMLDivElement | null>): FilmProgress {
  const [value, setValue] = useState<FilmProgress>({
    position: 0,
    index: 0,
    progress: 0,
    localProgress: 0,
    chapterIndex: 0,
    projectIndex: 0,
  });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    let previousY = window.scrollY;

    const update = () => {
      frameRef.current = null;
      const container = containerRef.current;
      if (!container) return;

      const height = container.offsetHeight;
      const maxScroll = Math.max(height - window.innerHeight, 1);
      const scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const position = scrollProgress * (SEGMENT_COUNT - 1);
      const index = Math.min(Math.max(Math.floor(position), 0), SEGMENT_COUNT - 1);
      const localProgress = Math.min(Math.max(position - index, 0), 1);
      const velocity = (window.scrollY - previousY) / Math.max(window.innerHeight, 1);
      const direction = window.scrollY > previousY ? 1 : window.scrollY < previousY ? -1 : 0;
      previousY = window.scrollY;

      updateScrollMetrics(window.scrollY, maxScroll, velocity, direction);

      const chapterIndex = index === 0 ? 0 : index === 1 ? 1 : index === 2 ? 2 : index === 3 ? 3 : index >= 4 && index <= 10 ? 4 : index === 11 ? 5 : index === 12 ? 6 : index === 13 ? 7 : 8;
      const projectIndex = index >= 4 && index <= 10 ? index - 4 : 0;

      setValue({
        position,
        index,
        progress: scrollProgress,
        localProgress,
        chapterIndex,
        projectIndex,
      });
    };

    const onScroll = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      updatePointerMetrics(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [containerRef]);

  return value;
}

import { useCallback, useEffect } from "react";
import { SEGMENT_COUNT, SEGMENT_NAMES } from "./useFilmProgress";
import {
  getProjectIndex,
  getStoryPosition,
  getStoryProgress,
  STORY_SLIDES,
} from "@/story/slides";

export function useSlideNavigation(containerRef: React.RefObject<HTMLDivElement | null>) {
  const jumpToSegment = useCallback((segment: number, projectIndex?: number) => {
    const container = containerRef.current;
    if (!container) return;
    const safeSegment = Math.min(Math.max(segment, 0), SEGMENT_COUNT - 1);
    const beatCount = STORY_SLIDES[safeSegment].beats ?? 1;
    const safeProjectIndex =
      projectIndex === undefined
        ? undefined
        : Math.min(Math.max(projectIndex, 0), beatCount - 1);
    const maxScroll = Math.max(container.offsetHeight - window.innerHeight, 1);
    const localProgress =
      safeSegment === 2
        ? ((safeProjectIndex ?? 0) + 0.5) / beatCount
        : 0.5;
    const targetProgress = getStoryProgress(safeSegment, localProgress);
    const target = targetProgress * maxScroll;
    window.dispatchEvent(
      new CustomEvent("film-programmatic-navigation", {
        detail: { progress: targetProgress },
      })
    );
    window.history.replaceState(null, "", `#${SEGMENT_NAMES[safeSegment]}`);
    window.scrollTo({ top: target, behavior: "smooth" });
  }, [containerRef]);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const index = SEGMENT_NAMES.indexOf(hash as (typeof SEGMENT_NAMES)[number]);
    if (index >= 0) {
      window.requestAnimationFrame(() => {
        if (hash === "projects") {
          try {
            const projectIndex = Number(window.sessionStorage.getItem("film-project-index") ?? "0");
            jumpToSegment(2, Number.isFinite(projectIndex) ? projectIndex : 0);
            return;
          } catch {}
        }
        jumpToSegment(index);
      });
    }
  }, [jumpToSegment]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest(
          "a, button, input, textarea, select, [contenteditable='true']"
        )
      ) {
        return;
      }

      const container = containerRef.current;
      const maxScroll = container
        ? Math.max(container.offsetHeight - window.innerHeight, 1)
        : 1;
      const position = getStoryPosition(window.scrollY / maxScroll);
      const current = Math.min(
        Math.floor(position),
        SEGMENT_COUNT - 1
      );

      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        if (current === 2) {
          const beats = STORY_SLIDES[current].beats ?? 1;
          const projectIndex = getProjectIndex(position);
          if (projectIndex < beats - 1) {
            jumpToSegment(current, projectIndex + 1);
            return;
          }
        }
        jumpToSegment(Math.min(current + 1, SEGMENT_COUNT - 1));
      } else if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        if (current === 2) {
          const beats = STORY_SLIDES[current].beats ?? 1;
          const projectIndex = getProjectIndex(position);
          if (projectIndex > 0) {
            jumpToSegment(current, projectIndex - 1);
            return;
          }
        }
        const previous = Math.max(current - 1, 0);
        jumpToSegment(
          previous,
          previous === 2 ? (STORY_SLIDES[previous].beats ?? 1) - 1 : undefined
        );
      } else if (event.key === "Home") {
        event.preventDefault();
        jumpToSegment(0);
      } else if (event.key === "End") {
        event.preventDefault();
        jumpToSegment(SEGMENT_COUNT - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpToSegment]);

  useEffect(() => {
    const onJump = (event: Event) => {
      const customEvent = event as CustomEvent<{ name?: string; segment?: number; projectIndex?: number }>;
      if (typeof customEvent.detail.segment === "number") {
        jumpToSegment(customEvent.detail.segment, customEvent.detail.projectIndex);
        return;
      }
      if (customEvent.detail.name) {
        const index = SEGMENT_NAMES.indexOf(customEvent.detail.name as (typeof SEGMENT_NAMES)[number]);
        if (index >= 0) jumpToSegment(index);
      }
    };
    window.addEventListener("film-jump", onJump);
    return () => window.removeEventListener("film-jump", onJump);
  }, [jumpToSegment]);

  return { jumpToSegment };
}

import { useCallback, useEffect } from "react";
import { SEGMENT_COUNT, SEGMENT_NAMES } from "./useFilmProgress";

export function useSlideNavigation(containerRef: React.RefObject<HTMLDivElement | null>) {
  const jumpToSegment = useCallback((segment: number, projectIndex?: number) => {
    const container = containerRef.current;
    if (!container) return;
    const safeSegment = Math.min(Math.max(segment, 0), SEGMENT_COUNT - 1);
    const maxScroll = Math.max(container.offsetHeight - window.innerHeight, 1);
    const baseProgress = safeSegment / (SEGMENT_COUNT - 1);
    const projectOffset =
      safeSegment === 2 && projectIndex !== undefined
        ? projectIndex / 7 / (SEGMENT_COUNT - 1)
        : 0;
    const target = (baseProgress + projectOffset) * maxScroll;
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
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      const active = window.location.hash;
      let current = active ? SEGMENT_NAMES.indexOf(active.slice(1) as (typeof SEGMENT_NAMES)[number]) : 0;
      if (current < 0) current = 0;

      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        jumpToSegment(Math.min(current + 1, SEGMENT_COUNT - 1));
      } else if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        jumpToSegment(Math.max(current - 1, 0));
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

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { FilmStage } from "@/components/film/FilmStage";
import {
  getStoryPosition,
  STORY_SLIDES,
  STORY_SNAP_POINTS,
} from "./slides";
import { updateDeckState } from "./deckState";

gsap.registerPlugin(ScrollTrigger);

const directionalSlideSnap = ScrollTrigger.snapDirectional(STORY_SNAP_POINTS);

export function Deck() {
  const lenis = useLenis();
  const mountedRef = useRef(false);
  const navigationTargetRef = useRef<number | null>(null);
  const navigationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
    };
  }, [lenis]);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    const runway = document.querySelector<HTMLElement>("[data-film-container]");
    if (!runway) return;

    const onProgrammaticNavigation = (event: Event) => {
      const progress = (event as CustomEvent<{ progress?: number }>).detail
        ?.progress;
      if (typeof progress !== "number") return;
      navigationTargetRef.current = Math.min(Math.max(progress, 0), 1);
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
      }
      navigationTimerRef.current = window.setTimeout(() => {
        navigationTargetRef.current = null;
        navigationTimerRef.current = null;
      }, 10000);
    };
    window.addEventListener(
      "film-programmatic-navigation",
      onProgrammaticNavigation
    );

    const trigger = ScrollTrigger.create({
      trigger: runway,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      snap: {
        snapTo: (value, self) =>
          navigationTargetRef.current ??
          directionalSlideSnap(value, self?.direction),
        duration: { min: 0.35, max: 0.9 },
        delay: 0.08,
        ease: "power2.inOut",
      },
      onUpdate: (self) => {
        const progress = Math.min(Math.max(self.progress, 0), 1);
        const navigationTarget = navigationTargetRef.current;
        if (
          navigationTarget !== null &&
          Math.abs(progress - navigationTarget) < 0.001
        ) {
          navigationTargetRef.current = null;
          if (navigationTimerRef.current !== null) {
            window.clearTimeout(navigationTimerRef.current);
            navigationTimerRef.current = null;
          }
        }
        const position = getStoryPosition(progress);
        const index = Math.min(Math.floor(position), STORY_SLIDES.length - 1);
        updateDeckState({
          progress: position,
          index,
          direction: self.direction > 0 ? 1 : self.direction < 0 ? -1 : 0,
          isTransitioning: self.isActive,
        });
      },
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("orientationchange", onResize);
    window.addEventListener("resize", onResize);
    return () => {
      trigger.kill();
      window.removeEventListener(
        "film-programmatic-navigation",
        onProgrammaticNavigation
      );
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
        navigationTimerRef.current = null;
      }
      navigationTargetRef.current = null;
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("resize", onResize);
      mountedRef.current = false;
    };
  }, []);

  return (
    <div className="story-deck">
      <FilmStage />
    </div>
  );
}

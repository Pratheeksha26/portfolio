import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { FilmStage } from "@/components/film/FilmStage";
import { STORY_SLIDES } from "./slides";
import { updateDeckState } from "./deckState";

gsap.registerPlugin(ScrollTrigger);

export function Deck() {
  const lenis = useLenis();
  const mountedRef = useRef(false);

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

    const trigger = ScrollTrigger.create({
      trigger: runway,
      start: "top top",
      end: "bottom bottom",
      pin: "#film-pin",
      pinSpacing: false,
      invalidateOnRefresh: true,
      snap: {
        snapTo: (value: number) => {
          const total = STORY_SLIDES.length - 1;
          return Math.round(value * total) / total;
        },
        duration: { min: 0.35, max: 0.9 },
        delay: 0.08,
        ease: "power2.inOut",
        directional: true,
      },
      onUpdate: (self) => {
        const progress = Math.min(Math.max(self.progress, 0), 1);
        const index = Math.min(
          STORY_SLIDES.length - 1,
          Math.round(progress * (STORY_SLIDES.length - 1))
        );
        updateDeckState({
          progress: progress * (STORY_SLIDES.length - 1),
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
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("resize", onResize);
      mountedRef.current = false;
    };
  }, []);

  return (
    <div className="story-deck">
      <div id="film-pin" className="sticky top-0 h-[100svh]">
        <FilmStage />
      </div>
    </div>
  );
}

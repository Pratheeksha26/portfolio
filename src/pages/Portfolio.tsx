import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { scheduleRobotPreload, useGraphicsTier } from "@/lib/3d";
import { updatePointerMetrics, updateScrollMetrics } from "@/lib/scrollState";
import { useReducedMotion } from "framer-motion";
import { HomeContent } from "./home/HomeContent";
import { usePlainViewPreference } from "@/lib/plain-view";

const Stage = lazy(() => import("@/components/three/Stage"));

export default function Portfolio() {
  const tier = useGraphicsTier();
  const [stageReady, setStageReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [plainViewPreference] = usePlainViewPreference();
  const plainView = Boolean(
    prefersReducedMotion || tier === "off" || plainViewPreference,
  );

  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (!targetId) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let previousY = window.scrollY;
    let previousTime = performance.now();
    let frame = 0;

    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const now = performance.now();
        const scrollY = window.scrollY;
        const elapsed = Math.max(now - previousTime, 1);
        const velocity = ((scrollY - previousY) / elapsed) * 16;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        updateScrollMetrics(
          scrollY,
          maxScroll,
          velocity,
          scrollY > previousY ? 1 : scrollY < previousY ? -1 : 0,
        );
        previousY = scrollY;
        previousTime = now;
      });
    };

    const updatePointer = (event: PointerEvent) => {
      updatePointerMetrics(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2,
      );
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  useEffect(() => {
    if (plainView) {
      setStageReady(false);
      return;
    }

    const cancelPreload = scheduleRobotPreload();
    let cancelled = false;
    const mountStage = () => {
      if (!cancelled) setStageReady(true);
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(mountStage, { timeout: 1200 });
      return () => {
        cancelled = true;
        cancelPreload();
        window.cancelIdleCallback(id);
      };
    }

    const timer = globalThis.setTimeout(mountStage, 120);
    return () => {
      cancelled = true;
      cancelPreload();
      globalThis.clearTimeout(timer);
    };
  }, [tier, plainView]);

  return (
    <div
      className="portfolio-page relative min-h-screen overflow-x-clip font-sans"
      data-stage-enabled={String(tier !== "off" && !plainView)}
    >
      {stageReady && tier !== "off" && (
        <Suspense fallback={null}>
          <Stage tier={tier} />
        </Suspense>
      )}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main-content">
        <HomeContent />
      </div>
    </div>
  );
}

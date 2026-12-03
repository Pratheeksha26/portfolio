import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { FilmStage } from "@/components/film/FilmStage";
import { RobotBubbleControl } from "@/components/three/RobotBubbleControl";
import { scheduleRobotPreload, useGraphicsTier } from "@/lib/3d";

const Stage = lazy(() => import("@/components/three/Stage"));

export default function Portfolio() {
  const tier = useGraphicsTier();
  const [stageReady, setStageReady] = useState(false);

  useEffect(() => {
    if (tier === "off") {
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
  }, [tier]);

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans selection:bg-primary/30 selection:text-foreground">
      {stageReady && tier !== "off" && (
        <Suspense fallback={null}>
          <Stage tier={tier} />
        </Suspense>
      )}
      {tier !== "off" && <RobotBubbleControl />}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="relative z-10 w-full">
        <FilmStage />
      </main>
    </div>
  );
}

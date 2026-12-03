import { lazy, Suspense, useEffect, useState } from "react";
import type { ComponentType } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { RobotBubbleControl } from "@/components/three/RobotBubbleControl";
import { scheduleRobotPreload, useGraphicsTier } from "@/lib/3d";
import { useReducedMotion } from "framer-motion";
import { PlainView } from "@/story/PlainView";

const Stage = lazy(() => import("@/components/three/Stage"));
const Deck = lazy(async () => {
  const module = await import("@/story/Deck");
  return { default: module.Deck };
}) as unknown as ComponentType;

export default function Portfolio() {
  const tier = useGraphicsTier();
  const [stageReady, setStageReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const plainParam = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("view") === "plain";
  const plainView = Boolean(prefersReducedMotion || tier === "off" || plainParam);

  useEffect(() => {
    if (plainView) {
      try {
        window.sessionStorage.setItem("portfolio-view", "plain");
      } catch {}
    }
  }, [plainView]);

  useEffect(() => {
    if (plainView) {
      setStageReady(false);
      return;
    }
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
  }, [tier, plainView]);

  if (plainView) {
    return (
      <div className="min-h-screen overflow-x-hidden font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main-content">
          <PlainView />
        </div>
      </div>
    );
  }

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
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Deck />
        </Suspense>
      </main>
    </div>
  );
}

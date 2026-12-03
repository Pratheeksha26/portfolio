import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Hackathons } from "@/components/sections/Hackathons";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { ScrollStateSync } from "@/components/three/ScrollStateSync";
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
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground relative">
      <ScrollStateSync tier={tier} />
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
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Hackathons />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

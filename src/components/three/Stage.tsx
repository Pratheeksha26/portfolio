import { Suspense, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import {
  readCssHslColor,
  type GraphicsTier,
} from "@/lib/3d";
import {
  notifyScrollActivity,
  scrollState,
  subscribeScrollActivity,
} from "@/lib/scrollState";
import { FlyingRobot } from "@/components/three/FlyingRobot";
import { BackgroundField } from "@/components/three/BackgroundField";
import { SkillsConstellation } from "@/components/three/SkillsConstellation";

interface StageProps {
  tier: Exclude<GraphicsTier, "off">;
}

function FrameController() {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const unsub = subscribeScrollActivity(() => {
      if (!document.hidden) invalidate();
    });

    const onVisibilityChange = () => {
      if (!document.hidden) {
        notifyScrollActivity();
        invalidate();
      }
    };

    const onResize = () => {
      notifyScrollActivity();
      invalidate();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize, { passive: true });

    // Trigger initial frames on mount
    notifyScrollActivity();
    invalidate();

    return () => {
      unsub();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
    };
  }, [invalidate]);

  useFrame(() => {
    if (document.hidden) return;
    const elapsedSinceActivity = performance.now() - scrollState.lastActivityTime;
    // Keep rendering smoothly while active or within 1.5s of last activity
    if (elapsedSinceActivity < 1500 || Math.abs(scrollState.velocity) > 0.05) {
      scrollState.velocity *= 0.92;
      if (Math.abs(scrollState.velocity) < 0.01) scrollState.velocity = 0;
      invalidate();
    }
  });

  return null;
}

export default function Stage({ tier }: StageProps) {
  const colors = useMemo(
    () => ({
      primary: readCssHslColor("--primary", "#22d3ee"),
      background: readCssHslColor("--background", "#05070d"),
    }),
    []
  );

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={tier === "lite" ? 1 : [1, 1.5]}
        frameloop="demand"
        gl={{
          antialias: tier === "full",
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 8], fov: 45 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <ambientLight intensity={1.1} />
        <hemisphereLight args={[colors.primary, colors.background, 1.1]} />
        <directionalLight position={[4, 6, 4]} intensity={1.7} color="#e0f2fe" />
        <pointLight position={[8, 6, 8]} intensity={1.6} color={colors.primary} />
        <pointLight position={[-8, -6, -6]} intensity={1.0} color="#38bdf8" />

        <FrameController />

        <Suspense fallback={null}>
          <BackgroundField tier={tier} />
          <SkillsConstellation tier={tier} />
          <FlyingRobot tier={tier} />
        </Suspense>
      </Canvas>
    </div>
  );
}

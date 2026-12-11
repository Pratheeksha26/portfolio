import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { readCssHslColor, type GraphicsTier } from "@/lib/3d";
import {
  notifyScrollActivity,
  scrollState,
  subscribeScrollActivity,
} from "@/lib/scrollState";
import { FlyingRobot } from "@/components/three/FlyingRobot";
import { BackgroundField } from "@/components/three/BackgroundField";
import { MorphingField } from "@/components/three/MorphingField";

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
    const visualViewport = window.visualViewport;

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize, { passive: true });
    visualViewport?.addEventListener("resize", onResize, { passive: true });
    visualViewport?.addEventListener("scroll", onResize, { passive: true });

    // Trigger initial frames on mount
    notifyScrollActivity();
    invalidate();

    return () => {
      unsub();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      visualViewport?.removeEventListener("resize", onResize);
      visualViewport?.removeEventListener("scroll", onResize);
    };
  }, [invalidate]);

  useFrame(() => {
    if (document.hidden) return;
    const elapsedSinceActivity =
      performance.now() - scrollState.lastActivityTime;
    // Keep rendering smoothly while active or within 1.5s of last activity
    if (elapsedSinceActivity < 1500 || Math.abs(scrollState.velocity) > 0.05) {
      scrollState.velocity *= 0.92;
      if (Math.abs(scrollState.velocity) < 0.01) scrollState.velocity = 0;
      invalidate();
    }
  });

  return null;
}

function AmbientShapes({ tier }: StageProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const time = state.clock.getElapsedTime();
    group.children.forEach((shape, index) => {
      shape.rotation.x += delta * (0.08 + index * 0.025);
      shape.rotation.y += delta * (0.12 + index * 0.03);
      shape.position.y = positions[index][1] + Math.sin(time + index * 2) * 0.2;
    });
  });

  const shapes = tier === "full" ? 3 : 2;
  const positions: [number, number, number][] = [
    [-6, 2, -4],
    [6, -2, -5],
    [5, 3, -6],
  ];

  return (
    <group ref={groupRef}>
      {positions.slice(0, shapes).map((position, index) => (
        <mesh key={index} position={position} scale={index === 1 ? 1.35 : 1}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshBasicMaterial
            color={index === 1 ? "#c9d6ff" : "#8fa8e8"}
            wireframe
            transparent
            opacity={0.12}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Stage({ tier }: StageProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const colors = useMemo(
    () => ({
      primary: readCssHslColor("--primary", "#22d3ee"),
      background: readCssHslColor("--background", "#05070d"),
    }),
    [],
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const rendererConfig = {
    antialias: tier === "full",
    alpha: true,
    powerPreference: "high-performance" as const,
  };
  const frameLoop = reducedMotion ? "demand" : "always";

  return (
    <>
      <div className="portfolio-stage-background" aria-hidden="true">
        <Canvas
          dpr={tier === "lite" ? 1 : [1, 1.5]}
          frameloop={frameLoop}
          gl={rendererConfig}
          camera={{ position: [0, 0, 10], fov: 35 }}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={35} />
          <ambientLight intensity={1.1} />
          <hemisphereLight args={[colors.primary, colors.background, 1.1]} />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.7}
            color="#e0f2fe"
          />
          <pointLight
            position={[8, 6, 8]}
            intensity={1.6}
            color={colors.primary}
          />
          <pointLight position={[-8, -6, -6]} intensity={1.0} color="#38bdf8" />
          <FrameController />
          <Suspense fallback={null}>
            <BackgroundField tier={tier} />
            <MorphingField tier={tier} />
            <AmbientShapes tier={tier} />
          </Suspense>
        </Canvas>
      </div>
      <div className="portfolio-stage-foreground" aria-hidden="true">
        <Canvas
          dpr={tier === "lite" ? 1 : [1, 1.5]}
          frameloop={frameLoop}
          gl={rendererConfig}
          camera={{ position: [0, 0, 10], fov: 35 }}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={35} />
          <ambientLight intensity={1.1} />
          <hemisphereLight args={[colors.primary, colors.background, 1.1]} />
          <directionalLight
            position={[2, 4, 6]}
            intensity={0.9}
            color="#ffffff"
          />
          <directionalLight
            position={[-5, 1, -2]}
            intensity={1.2}
            color="#8fa8e8"
          />
          <FrameController />
          <Suspense fallback={null}>
            <FlyingRobot tier={tier} />
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import {
  ROBOT_MODEL_URL,
  readCssHslColor,
  type GraphicsTier,
} from "@/lib/3d";
import {
  notifyScrollActivity,
  scrollState,
  subscribeScrollActivity,
} from "@/lib/scrollState";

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

function RobotAnchorPreview({ tier }: { tier: Exclude<GraphicsTier, "off"> }) {
  const { scene } = useGLTF(ROBOT_MODEL_URL);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useEffect(() => {
    return () => {
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    const targetX = viewport.width * 0.24;
    const targetY = Math.sin(t * 1.4) * 0.06;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      targetX,
      5,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      targetY,
      5,
      delta
    );

    const rotY =
      tier === "full"
        ? scrollState.pointerX * 0.42
        : Math.sin(t * 0.6) * 0.15;
    const rotX = tier === "full" ? -scrollState.pointerY * 0.18 : 0;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      rotY,
      5,
      delta
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      rotX,
      5,
      delta
    );
  });

  const scale = tier === "lite" ? 2.4 : 3.2;

  return (
    <group ref={groupRef} scale={scale}>
      <primitive object={scene} />
    </group>
  );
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
          <RobotAnchorPreview tier={tier} />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ROBOT_MODEL_URL, type GraphicsTier } from "@/lib/3d";
import { notifyScrollActivity, scrollState } from "@/lib/scrollState";
import { stageState, subscribeStageState } from "@/lib/stageState";

interface FlyingRobotProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function FlyingRobot({ tier }: FlyingRobotProps) {
  const { scene } = useGLTF(ROBOT_MODEL_URL);
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const heroAnchorRef = useRef<{
    normX: number;
    docCenterY: number;
    visible: boolean;
  }>({
    normX: 0.44,
    docCenterY: 420,
    visible: true,
  });

  const waveUntilRef = useRef(0);
  const barrelRollStartRef = useRef<number | null>(null);
  const lastCommandSeqRef = useRef(0);

  // Measure actual GLB bounding box so scale is exact regardless of model units
  const { modelHeight, modelCenter, nodes } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const head = scene.getObjectByName("Head_Head_0") ?? null;
    const leftArm = scene.getObjectByName("LeftArm_HandCircleMat_0") ?? null;

    return {
      modelHeight: Math.max(size.y, 0.01),
      modelCenter: center,
      nodes: { head, leftArm },
    };
  }, [scene]);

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

  // Listen to stageState commands (wave, barrelRoll, drag)
  useEffect(() => {
    return subscribeStageState(() => {
      const cmd = stageState.robotCommand;
      if (cmd && cmd.seq !== lastCommandSeqRef.current) {
        lastCommandSeqRef.current = cmd.seq;
        const now = performance.now();
        if (cmd.type === "wave") {
          waveUntilRef.current = now + 2600;
        } else if (cmd.type === "barrelRoll") {
          barrelRollStartRef.current = now;
        }
      }
      notifyScrollActivity();
    });
  }, []);

  // Measure the Hero anchor so the robot stays anchored at the heading
  useEffect(() => {
    const measureHero = () => {
      const el = document.querySelector<HTMLElement>('[data-robot-anchor="hero"]');
      const winW = window.innerWidth || 1440;
      const winH = window.innerHeight || 900;

      if (!el) {
        heroAnchorRef.current = {
          normX: 0.44,
          docCenterY: winH * 0.5,
          visible: winW >= 1024,
        };
        return;
      }

      const rect = el.getBoundingClientRect();
      const visible = rect.width > 0 && rect.height > 0;
      const normX = visible ? ((rect.left + rect.width * 0.5) / winW) * 2 - 1 : 0.44;
      const docCenterY = visible
        ? rect.top + window.scrollY + rect.height * 0.5
        : winH * 0.5;

      heroAnchorRef.current = { normX, docCenterY, visible };
      notifyScrollActivity();
    };

    measureHero();

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureHero, 120);
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const now = performance.now();
    const anchor = heroAnchorRef.current;

    if (!anchor.visible) {
      group.visible = false;
      return;
    }

    const winH = window.innerHeight || 900;
    const currentViewY = anchor.docCenterY - scrollState.scrollY;
    const normY = 1 - (currentViewY / winH) * 2;

    if (normY > 1.85) {
      group.visible = false;
      return;
    }
    group.visible = true;

    const drag = stageState.robotDrag;
    const targetX = anchor.normX * (viewport.width * 0.5) + drag.offsetX;
    const targetY =
      normY * (viewport.height * 0.5) + drag.offsetY + Math.sin(t * 1.4) * 0.05;

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 10, dt);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 12, dt);
    group.position.z = THREE.MathUtils.damp(group.position.z, 0.4, 8, dt);

    // Fill ~54% of viewport height on full, ~36% on lite
    const desiredWorldHeight = viewport.height * (tier === "lite" ? 0.36 : 0.54);
    const targetScale = desiredWorldHeight / modelHeight;
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 8, dt);
    group.scale.setScalar(nextScale);

    // Stand upright while smoothly looking toward the mouse cursor
    const relCursorX = THREE.MathUtils.clamp(
      scrollState.pointerX - anchor.normX,
      -1.0,
      1.0
    );
    const relCursorY = THREE.MathUtils.clamp(
      scrollState.pointerY - normY,
      -1.0,
      1.0
    );

    const lookYaw = relCursorX * 0.45;
    const lookPitch = -relCursorY * 0.12;

    const targetYaw = drag.yaw + lookYaw;
    const targetPitch = drag.pitch + lookPitch;

    let targetRoll = 0;
    if (barrelRollStartRef.current !== null) {
      const elapsed = (now - barrelRollStartRef.current) / 1000;
      if (elapsed < 0.85) {
        targetRoll = (elapsed / 0.85) * Math.PI * 2;
      } else {
        barrelRollStartRef.current = null;
      }
    }

    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetYaw, 7, dt);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetPitch, 7, dt);
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetRoll, 7, dt);

    // Head look-at & arm wave
    if (nodes.head) {
      nodes.head.rotation.y = THREE.MathUtils.damp(
        nodes.head.rotation.y,
        relCursorX * 0.25,
        9,
        dt
      );
      nodes.head.rotation.x = THREE.MathUtils.damp(
        nodes.head.rotation.x,
        -relCursorY * 0.14,
        9,
        dt
      );
    }

    const isWaving = now < waveUntilRef.current;
    if (nodes.leftArm) {
      const armTarget = isWaving ? Math.sin(t * 7.5) * 0.45 + 0.35 : 0;
      nodes.leftArm.rotation.z = THREE.MathUtils.damp(
        nodes.leftArm.rotation.z,
        armTarget,
        8,
        dt
      );
    }

    if (isWaving || barrelRollStartRef.current !== null || drag.isDragging) {
      notifyScrollActivity();
    }
  });

  return (
    <group ref={groupRef}>
      <group position={[-modelCenter.x, -modelCenter.y, -modelCenter.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ROBOT_MODEL_URL, type GraphicsTier } from "@/lib/3d";
import { notifyScrollActivity, scrollState } from "@/lib/scrollState";
import { stageState, subscribeStageState } from "@/lib/stageState";
import { ROBOT_BEATS, type RobotBeat } from "@/data/robotBeats";

interface Waypoint {
  beat: RobotBeat;
  docY: number;
  point: THREE.Vector3;
}

interface FlyingRobotProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function FlyingRobot({ tier }: FlyingRobotProps) {
  const { scene } = useGLTF(ROBOT_MODEL_URL);
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const thrusterRef = useRef<THREE.Mesh>(null);
  const thrusterMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const waypointsRef = useRef<Waypoint[]>([]);
  const curveRef = useRef<THREE.CatmullRomCurve3 | null>(null);
  const smoothedURef = useRef(0);
  const prevPosRef = useRef(new THREE.Vector3());
  const waveUntilRef = useRef(0);
  const barrelRollStartRef = useRef<number | null>(null);
  const lastCommandSeqRef = useRef(0);

  // Locate named sub-nodes in ai_robot.glb for procedural animation
  const nodes = useMemo(() => {
    const head = scene.getObjectByName("Head_Head_0") ?? null;
    const leftArm = scene.getObjectByName("LeftArm_HandCircleMat_0") ?? null;
    return { head, leftArm };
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

  // Listen to stageState commands (wave, barrelRoll)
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

  // Measure DOM anchors and build centripetal CatmullRomCurve3
  useEffect(() => {
    const measureAnchors = () => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>("[data-robot-anchor]")
      );
      if (els.length === 0) return;

      const winW = window.innerWidth || 1440;
      const winH = window.innerHeight || 900;
      const scrollY = window.scrollY;

      const measured: Waypoint[] = [];
      for (const el of els) {
        const id = el.dataset.robotAnchor;
        if (!id) continue;
        const beat =
          ROBOT_BEATS.find((b) => b.anchorId === id) ?? {
            anchorId: id,
            side: (el.dataset.robotSide as RobotBeat["side"]) ?? "right",
            scaleMultiplier: 0.88,
            pose: "cruise" as const,
            viewportYOffset: 0,
          };

        const rect = el.getBoundingClientRect();
        const docY = rect.top + scrollY + rect.height * 0.35;

        let normX: number;
        if (id === "hero" && rect.width > 0 && tier === "full") {
          normX = ((rect.left + rect.width / 2) / winW) * 2 - 1;
        } else if (beat.side === "left") {
          normX = tier === "lite" ? -0.74 : winW >= 1280 ? -0.78 : -0.82;
        } else if (beat.side === "right") {
          normX = tier === "lite" ? 0.74 : winW >= 1280 ? 0.78 : 0.82;
        } else {
          normX = 0;
        }

        const worldX = normX * (viewport.width / 2);
        const worldY = beat.viewportYOffset * viewport.height;
        const worldZ = beat.side === "left" ? -0.25 : 0.15;

        measured.push({
          beat,
          docY,
          point: new THREE.Vector3(worldX, worldY, worldZ),
        });
      }

      measured.sort((a, b) => a.docY - b.docY);
      if (measured.length < 2) return;

      waypointsRef.current = measured;
      curveRef.current = new THREE.CatmullRomCurve3(
        measured.map((w) => w.point),
        false,
        "centripetal",
        0.5
      );
      notifyScrollActivity();
    };

    measureAnchors();

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureAnchors, 150);
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [tier, viewport.width, viewport.height]);

  const tempPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const curve = curveRef.current;
    const waypoints = waypointsRef.current;
    if (!group || !curve || waypoints.length < 2) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const now = performance.now();

    // Map current scroll center to normalized curve parameter u in [0, 1]
    const viewCenterY = scrollState.scrollY + (window.innerHeight || 900) * 0.42;
    let targetU = 0;
    const lastIdx = waypoints.length - 1;

    if (viewCenterY <= waypoints[0].docY) {
      targetU = 0;
    } else if (viewCenterY >= waypoints[lastIdx].docY) {
      targetU = 1;
    } else {
      for (let i = 0; i < lastIdx; i++) {
        const a = waypoints[i].docY;
        const b = waypoints[i + 1].docY;
        if (viewCenterY >= a && viewCenterY <= b) {
          const segT = (viewCenterY - a) / Math.max(b - a, 1);
          targetU = (i + segT) / lastIdx;
          break;
        }
      }
    }

    smoothedURef.current = THREE.MathUtils.damp(
      smoothedURef.current,
      targetU,
      4.5,
      dt
    );

    curve.getPoint(smoothedURef.current, tempPos);

    // Determine nearest active beat
    const beatIndex = Math.min(
      Math.round(smoothedURef.current * lastIdx),
      lastIdx
    );
    const activeBeat = waypoints[beatIndex].beat;

    // Optional project-row hover park
    if (
      tier === "full" &&
      activeBeat.anchorId === "projects" &&
      stageState.hoveredProjectSlug &&
      stageState.hoveredProjectNormY !== null
    ) {
      const hoverWorldY = THREE.MathUtils.clamp(
        (0.5 - stageState.hoveredProjectNormY) * viewport.height * 0.7,
        -viewport.height * 0.28,
        viewport.height * 0.28
      );
      tempPos.y = THREE.MathUtils.lerp(tempPos.y, hoverWorldY, 0.75);
    }

    // Skills beat gentle circular orbit
    if (activeBeat.pose === "orbit") {
      tempPos.x += Math.cos(t * 1.1) * 0.16;
      tempPos.y += Math.sin(t * 1.1) * 0.1;
    }

    // Subtle sine hover offset so the robot never looks frozen
    tempPos.y += Math.sin(t * 1.6) * 0.06;

    const dx = tempPos.x - prevPosRef.current.x;
    prevPosRef.current.copy(tempPos);

    group.position.x = THREE.MathUtils.damp(group.position.x, tempPos.x, 7, dt);
    group.position.y = THREE.MathUtils.damp(group.position.y, tempPos.y, 7, dt);
    group.position.z = THREE.MathUtils.damp(group.position.z, tempPos.z, 7, dt);

    // Scale: ~20vh on full, ~14vh on lite
    const baseHeightFraction = tier === "lite" ? 0.14 : 0.2;
    const targetScale =
      ((viewport.height * baseHeightFraction) / 1.4) * activeBeat.scaleMultiplier;
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 5, dt);
    group.scale.setScalar(nextScale);

    // Flight feel: bank/roll into lateral motion (max ~20deg = 0.35rad)
    let targetRoll = THREE.MathUtils.clamp(-dx * 2.4, -0.35, 0.35);

    // Barrel roll easter egg
    if (barrelRollStartRef.current !== null) {
      const elapsed = (now - barrelRollStartRef.current) / 1000;
      if (elapsed < 0.85) {
        targetRoll += (elapsed / 0.85) * Math.PI * 2;
      } else {
        barrelRollStartRef.current = null;
      }
    }

    // Pitch forward when scrolling down, back when scrolling up (max ~12deg = 0.21rad)
    const scrollPitch = THREE.MathUtils.clamp(
      scrollState.velocity * 0.015,
      -0.21,
      0.21
    );
    const pointerPitch =
      tier === "full" && now - scrollState.lastActivityTime > 400
        ? -scrollState.pointerY * 0.14
        : 0;
    const targetPitch = scrollPitch + pointerPitch;

    // Yaw: face direction of travel while moving, ease back to reader/cursor when idle > 400ms
    const isMoving = Math.abs(scrollState.velocity) > 0.35 || Math.abs(dx) > 0.004;
    const travelYaw = THREE.MathUtils.clamp(dx * 4.5, -0.55, 0.55);
    const idleYaw =
      tier === "full"
        ? scrollState.pointerX * 0.36
        : Math.sin(t * 0.65) * 0.12;
    const targetYaw = isMoving ? travelYaw : idleYaw;

    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetRoll, 6, dt);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetPitch, 6, dt);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetYaw, 5, dt);

    // Procedural sub-node animation (wave arm on contact or "Say hi")
    const isWaving = activeBeat.pose === "wave" || now < waveUntilRef.current;
    if (nodes.leftArm) {
      const armTarget = isWaving ? Math.sin(t * 7.5) * 0.45 + 0.35 : 0;
      nodes.leftArm.rotation.z = THREE.MathUtils.damp(
        nodes.leftArm.rotation.z,
        armTarget,
        8,
        dt
      );
    }
    if (nodes.head) {
      const headTilt =
        tier === "full" ? scrollState.pointerY * 0.12 : Math.sin(t * 0.9) * 0.05;
      nodes.head.rotation.x = THREE.MathUtils.damp(
        nodes.head.rotation.x,
        headTilt,
        5,
        dt
      );
    }

    // Thruster glow on full tier
    if (tier === "full" && thrusterRef.current && thrusterMatRef.current) {
      const speedNorm = THREE.MathUtils.clamp(
        Math.abs(scrollState.velocity) * 0.06,
        0.08,
        0.9
      );
      thrusterMatRef.current.opacity = THREE.MathUtils.damp(
        thrusterMatRef.current.opacity,
        speedNorm * 0.55,
        8,
        dt
      );
      const pulse = 0.85 + speedNorm * 0.9 + Math.sin(t * 14) * 0.08;
      thrusterRef.current.scale.set(pulse * 0.28, pulse * 0.42, pulse * 0.28);
    }

    // Keep invalidating during active wave or barrel roll
    if (isWaving || barrelRollStartRef.current !== null) {
      notifyScrollActivity();
    }
  });

  return (
    <group ref={groupRef} scale={2.4}>
      <primitive object={scene} />
      {tier === "full" && (
        <mesh ref={thrusterRef} position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.32, 12, 12]} />
          <meshBasicMaterial
            ref={thrusterMatRef}
            color="#22d3ee"
            transparent
            opacity={0.12}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

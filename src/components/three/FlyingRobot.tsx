import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ROBOT_MODEL_URL, type GraphicsTier } from "@/lib/3d";
import { notifyScrollActivity, scrollState } from "@/lib/scrollState";
import { stageState, subscribeStageState } from "@/lib/stageState";
import { getStoryPosition } from "@/story/slides";

useGLTF.setDecoderPath("/draco/");

interface WavingArm {
  pivot: THREE.Group;
  raiseAngle: number;
}

function createWavingArm(scene: THREE.Group): WavingArm | null {
  const existingPivot = scene.getObjectByName("RobotWavingArmPivot");
  if (existingPivot instanceof THREE.Group) {
    return {
      pivot: existingPivot,
      raiseAngle: Number(existingPivot.userData.raiseAngle ?? 0),
    };
  }
  const body = scene.getObjectByName("Head_Head_0");
  const armAnchor = scene.getObjectByName("LeftArm_HandCircleMat_0");
  if (
    !(body instanceof THREE.Mesh) ||
    !body.geometry.index ||
    !(armAnchor instanceof THREE.Mesh) ||
    !armAnchor.parent
  ) {
    console.warn("Robot wave unavailable: the model has no separable arm geometry.");
    return null;
  }

  // The GLB stores arm shells in the body mesh, separate from the shoulder plate.
  scene.updateMatrixWorld(true);
  const position = body.geometry.getAttribute("position");
  const index = body.geometry.index;
  const parents = Array.from({ length: position.count }, (_, vertex) => vertex);
  const find = (vertex: number): number => {
    if (parents[vertex] !== vertex) parents[vertex] = find(parents[vertex]);
    return parents[vertex];
  };
  const union = (first: number, second: number) => {
    const firstRoot = find(first);
    const secondRoot = find(second);
    if (firstRoot !== secondRoot) parents[secondRoot] = firstRoot;
  };

  for (let offset = 0; offset < index.count; offset += 3) {
    const first = index.getX(offset);
    const second = index.getX(offset + 1);
    const third = index.getX(offset + 2);
    union(first, second);
    union(first, third);
  }

  const components = new Map<number, { indices: number[]; bounds: THREE.Box3 }>();
  for (let offset = 0; offset < index.count; offset += 3) {
    const triangle = [
      index.getX(offset),
      index.getX(offset + 1),
      index.getX(offset + 2),
    ];
    const root = find(triangle[0]);
    let component = components.get(root);
    if (!component) {
      component = { indices: [], bounds: new THREE.Box3() };
      components.set(root, component);
    }
    component.indices.push(...triangle);
    for (const vertex of triangle) {
      component.bounds.expandByPoint(
        new THREE.Vector3(
          position.getX(vertex),
          position.getY(vertex),
          position.getZ(vertex)
        )
      );
    }
  }

  const shoulderPosition = armAnchor.getWorldPosition(new THREE.Vector3());
  const wavingComponents = new Set<number>();
  const wavingBounds = new THREE.Box3();
  for (const [root, component] of components) {
    const worldBounds = component.bounds.clone().applyMatrix4(body.matrixWorld);
    const center = worldBounds.getCenter(new THREE.Vector3());
    if (
      center.x < shoulderPosition.x - 0.004 &&
      center.y > shoulderPosition.y - 0.09 &&
      center.y < shoulderPosition.y + 0.005
    ) {
      wavingComponents.add(root);
      wavingBounds.union(worldBounds);
    }
  }

  if (wavingComponents.size === 0) {
    console.warn("Robot wave unavailable: could not identify the arm and hand geometry.");
    return null;
  }

  const armIndices: number[] = [];
  const remainingIndices: number[] = [];
  for (let offset = 0; offset < index.count; offset += 3) {
    const triangle = [
      index.getX(offset),
      index.getX(offset + 1),
      index.getX(offset + 2),
    ];
    (wavingComponents.has(find(triangle[0])) ? armIndices : remainingIndices)
      .push(...triangle);
  }

  const pivot = new THREE.Group();
  pivot.name = "RobotWavingArmPivot";
  pivot.position.copy(armAnchor.position);
  armAnchor.parent.add(pivot);

  scene.updateMatrixWorld(true);
  const armGeometry = body.geometry.clone();
  armGeometry.setIndex(armIndices);
  armGeometry.applyMatrix4(
    pivot.matrixWorld.clone().invert().multiply(body.matrixWorld)
  );
  body.geometry.setIndex(remainingIndices);

  const armMesh = new THREE.Mesh(armGeometry, body.material);
  armMesh.castShadow = body.castShadow;
  armMesh.receiveShadow = body.receiveShadow;
  pivot.add(armMesh);

  const armDirection = wavingBounds
    .getCenter(new THREE.Vector3())
    .sub(shoulderPosition);
  const restingAngle = Math.atan2(armDirection.y, armDirection.x);
  const raisedAngle = (armDirection.x < 0 ? -Math.PI : 0) - restingAngle;
  pivot.userData.raiseAngle = raisedAngle;
  return { pivot, raiseAngle: raisedAngle };
}

interface FlyingRobotProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function FlyingRobot({ tier }: FlyingRobotProps) {
  const { scene } = useGLTF(ROBOT_MODEL_URL);
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const waveUntilRef = useRef(0);
  const barrelRollStartRef = useRef<number | null>(null);
  const lastCommandSeqRef = useRef(0);

  // Measure actual GLB bounding box so scale is exact regardless of model units
  const { modelHeight, modelCenter, wavingArm } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    return {
      modelHeight: Math.max(size.y, 0.01),
      modelCenter: center,
      wavingArm: createWavingArm(scene),
    };
  }, [scene]);

  useEffect(() => {
    scene.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const material of materials) {
        material.transparent = false;
        material.opacity = 1;
        material.depthWrite = true;
        if (material instanceof THREE.MeshStandardMaterial) {
          material.emissive.set("#0b5262");
          material.emissiveIntensity = 0.28;
        }
        material.needsUpdate = true;
      }
    });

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

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const now = performance.now();
    const viewportWidth = window.innerWidth;
    const segmentPosition = getStoryPosition(scrollState.progress);
    const smoothStep = (value: number) => value * value * (3 - 2 * value);
    const heroPresence =
      1 - smoothStep(THREE.MathUtils.clamp((segmentPosition - 0.5) / 0.5, 0, 1));
    const contactPresence = smoothStep(
      THREE.MathUtils.clamp((segmentPosition - 8) / 0.5, 0, 1)
    );
    const robotPresence = Math.max(heroPresence, contactPresence);
    if (robotPresence <= 0.001) {
      group.visible = false;
      group.scale.setScalar(0);
      return;
    }
    group.visible = true;

    const isContact = contactPresence > heroPresence;
    const targetNormX =
      isContact
        ? viewportWidth <= 480
          ? 0.6
          : viewportWidth < 1024
            ? 0.36
            : 0.38
        : viewportWidth <= 480
          ? 0.25
          : viewportWidth < 1024
            ? 0.32
            : 0.4;
    const targetNormY = isContact
      ? viewportWidth <= 480
        ? window.innerHeight < 720
          ? -0.76
          : -0.58
        : viewportWidth < 1024
          ? 0
          : 0.1
      : viewportWidth < 480
        ? -0.69
        : viewportWidth < 1024
          ? -0.42
          : 0;

    const drag = stageState.robotDrag;
    const targetX = targetNormX * (viewport.width * 0.5) + drag.offsetX;
    const targetY =
      targetNormY * (viewport.height * 0.5) + drag.offsetY + Math.sin(t * 1.4) * 0.05;

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 10, dt);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 12, dt);
    group.position.z = THREE.MathUtils.damp(group.position.z, 0.4, 8, dt);

    const heightRatio = isContact
      ? viewportWidth <= 480
        ? window.innerHeight < 720
          ? 0.1
          : 0.2
        : viewportWidth < 1024
          ? 0.35
          : 0.42
      : viewportWidth <= 480
        ? 0.25
        : viewportWidth < 1024
          ? 0.42
          : tier === "lite"
            ? 0.62
            : 0.72;
    const desiredWorldHeight = viewport.height * heightRatio * robotPresence;
    const targetScale = desiredWorldHeight / modelHeight;
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 8, dt);
    group.scale.setScalar(nextScale);

    // Stand upright while smoothly looking toward the mouse cursor
    const relCursorX = THREE.MathUtils.clamp(
      scrollState.pointerX - targetNormX,
      -1.0,
      1.0
    );
    const relCursorY = THREE.MathUtils.clamp(
      scrollState.pointerY - targetNormY,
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

    const isWaving = now < waveUntilRef.current;
    if (wavingArm) {
      const waveAngle = isWaving
        ? wavingArm.raiseAngle + Math.sin(t * 7.5) * 0.48
        : 0;
      wavingArm.pivot.rotation.z = THREE.MathUtils.damp(
        wavingArm.pivot.rotation.z,
        waveAngle,
        12,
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

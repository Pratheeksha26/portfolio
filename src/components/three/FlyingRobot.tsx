import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ROBOT_MODEL_URL, type GraphicsTier } from "@/lib/3d";
import { notifyScrollActivity, scrollState } from "@/lib/scrollState";
import {
  stageState,
  subscribeStageState,
  toggleRobotBreakApart,
} from "@/lib/stageState";

useGLTF.setDecoderPath("/draco/");

interface RobotPart {
  pivot: THREE.Group;
  home: THREE.Vector3;
  direction: THREE.Vector3;
  side: number;
}

function makeWhiteEyeTexture(
  source: THREE.Texture | null,
): THREE.Texture | null {
  if (!source || !source.image) return source;
  const img = source.image as HTMLImageElement | HTMLCanvasElement | ImageBitmap;
  const width = "width" in img ? img.width : 0;
  const height = "height" in img ? img.height : 0;
  if (!width || !height) return source;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return source;

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.max(data[i], data[i + 1], data[i + 2]);
    const v = lum > 30 ? Math.min(255, Math.round(lum * 1.15)) : 0;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
  }
  ctx.putImageData(imageData, 0, 0);

  const next = new THREE.CanvasTexture(canvas);
  next.flipY = source.flipY;
  next.colorSpace = source.colorSpace;
  next.wrapS = source.wrapS;
  next.wrapT = source.wrapT;
  next.needsUpdate = true;
  return next;
}

function createRobotModel(source: THREE.Group): {
  root: THREE.Group;
  height: number;
  parts: RobotPart[];
} {
  const model = source.clone(true);
  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry = object.geometry.clone();
    object.material = Array.isArray(object.material)
      ? object.material.map((material) => material.clone())
      : object.material.clone();
  });

  const head = model.getObjectByName("Head");
  const eyes = model.getObjectByName("Head_Eyes_0");
  if (head && eyes) {
    model.updateMatrixWorld(true);
    const direction = new THREE.Box3()
      .setFromObject(eyes)
      .getCenter(new THREE.Vector3())
      .sub(new THREE.Box3().setFromObject(head).getCenter(new THREE.Vector3()));
    model.rotation.y = -Math.atan2(direction.x, direction.z);
  }

  model.updateMatrixWorld(true);
  const initialBounds = new THREE.Box3().setFromObject(model);
  const initialSize = initialBounds.getSize(new THREE.Vector3());
  const height = Math.max(initialSize.y, 0.001);
  model.scale.multiplyScalar(1 / height);
  model.updateMatrixWorld(true);
  model.position.sub(
    new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3()),
  );
  model.updateMatrixWorld(true);

  const newspaperPaper = new THREE.Color("#efe7d6");
  const newspaperInk = new THREE.Color("#231e18");
  const newspaperCrimson = new THREE.Color("#8b231d");
  const antennaTipColor = new THREE.Color("#292e2b");
  const antennaBlack = new THREE.Color("#000000");
  const eyeWhite = new THREE.Color("#ffffff");

  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    materials.forEach((material) => {
      if (material instanceof THREE.MeshStandardMaterial) {
        const objName = object.name.toLowerCase();
        const matName = material.name.toLowerCase();
        const isEye = objName.includes("eye") || matName.includes("eye");
        const isAntennaTip =
          objName.includes("antenna_light") || matName === "light";
        const isAntennaStem =
          objName.includes("antenna_antenna") || matName === "antenna";
        const isAntennaHolder =
          objName.includes("antenna_holder") || matName === "holder";
        const isAntennaBulb =
          objName.includes("bulb") ||
          matName.includes("bulb") ||
          matName.includes("glow") ||
          (!isEye &&
            (material.emissive.b > material.emissive.r + 0.08 ||
              material.color.b > material.color.r + 0.08));

        if (isEye) {
          if (material.map) material.map = makeWhiteEyeTexture(material.map);
          if (material.emissiveMap) {
            material.emissiveMap = makeWhiteEyeTexture(material.emissiveMap);
          }
          material.color.copy(eyeWhite);
          material.emissive.copy(eyeWhite);
          material.emissiveIntensity = 1;
        } else if (isAntennaTip) {
          material.map = null;
          material.emissiveMap = null;
          material.color.copy(antennaTipColor);
          material.emissive.copy(antennaTipColor);
          material.emissiveIntensity = 0.55;
        } else if (isAntennaStem || isAntennaHolder) {
          material.map = null;
          material.emissiveMap = null;
          material.color.copy(antennaBlack);
          material.emissive.copy(antennaBlack);
        } else if (isAntennaBulb) {
          material.map = null;
          material.emissiveMap = null;
          material.color.copy(newspaperCrimson);
          material.emissive.copy(newspaperCrimson);
          material.emissiveIntensity = 0.55;
        } else {
          const hsl = { h: 0, s: 0, l: 0 };
          material.color.getHSL(hsl);
          const target = hsl.l > 0.42 ? newspaperPaper : newspaperInk;
          material.color.lerp(target, 0.82);
          material.emissive.multiplyScalar(0.15);
          material.roughness = Math.max(material.roughness, 0.45);
        }
        material.metalness = Math.min(material.metalness, 0.22);
        material.needsUpdate = true;
      }
    });
  });

  const root = new THREE.Group();
  root.name = "PortfolioRobot";
  root.add(model);
  root.updateMatrixWorld(true);

  const partNames = [
    "Head",
    "Neck",
    "Chest",
    "MidSpine",
    "Hips",
    "LeftArm",
    "RightArm",
    "LeftWheel",
    "RightWheel",
  ];
  const parts: RobotPart[] = [];

  partNames.forEach((name, index) => {
    const object = root.getObjectByName(name);
    if (!object) return;

    const bounds = new THREE.Box3().setFromObject(object);
    const home = bounds.getCenter(new THREE.Vector3());
    if (name.includes("Arm")) home.y = bounds.max.y - 0.03;
    if (name === "Head") home.y = bounds.min.y;

    const pivot = new THREE.Group();
    pivot.name = `RobotPartPivot_${name}`;
    pivot.position.copy(home);
    root.add(pivot);
    root.updateMatrixWorld(true);
    pivot.attach(object);

    const angle = index * 2.4;
    const direction = new THREE.Vector3(
      Math.cos(angle) * 0.5,
      home.y * 0.8 + Math.sin(angle) * 0.15,
      Math.sin(angle) * 0.4,
    );
    parts.push({
      pivot,
      home: home.clone(),
      direction,
      side: Math.sign(home.x) || 1,
    });
  });

  return { root, height: 1, parts };
}

interface FlyingRobotProps {
  tier: Exclude<GraphicsTier, "off">;
}

const ABOUT_FLIP_INTERVAL_SECONDS = 6;
const ABOUT_FLIP_DURATION_SECONDS = 0.9;

export function FlyingRobot({ tier }: FlyingRobotProps) {
  const { scene: source } = useGLTF(ROBOT_MODEL_URL);
  const { viewport, camera, gl, size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const waveUntilRef = useRef(0);
  const cheerUntilRef = useRef(0);
  const spinStartRef = useRef<number | null>(null);
  const barrelRollStartRef = useRef<number | null>(null);
  const lastCommandSeqRef = useRef(0);
  const breakAmountRef = useRef(stageState.robotBroken ? 1 : 0);
  const mobileLayout = useMemo(
    () => window.matchMedia("(max-width: 900px)"),
    [],
  );

  const robot = useMemo(() => createRobotModel(source), [source]);

  useEffect(() => {
    return () => {
      robot.root.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material.dispose();
        }
      });
    };
  }, [robot]);

  useEffect(() => {
    const playCommand = () => {
      const command = stageState.robotCommand;
      if (command && command.seq !== lastCommandSeqRef.current) {
        lastCommandSeqRef.current = command.seq;
        const now = performance.now();
        if (command.type === "wave") {
          waveUntilRef.current = now + 5000;
        } else if (command.type === "cheer") {
          cheerUntilRef.current = now + 4200;
        } else if (command.type === "spin") {
          spinStartRef.current = now;
        } else if (command.type === "barrelRoll") {
          barrelRollStartRef.current = now;
        }
      }
    };

    playCommand();
    return subscribeStageState(() => {
      playCommand();
      notifyScrollActivity();
    });
  }, []);

  useEffect(() => {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onClick = (event: MouseEvent) => {
      if (mobileLayout.matches) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("a, button, nav, input, textarea, select")
      ) {
        return;
      }

      const group = groupRef.current;
      const bounds = gl.domElement.getBoundingClientRect();
      if (!group?.visible || bounds.width <= 0 || bounds.height <= 0) return;

      pointer.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.intersectObject(robot.root, true).length > 0) {
        toggleRobotBreakApart();
      }
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [camera, gl]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const time = state.clock.getElapsedTime();
    const isMobile = mobileLayout.matches;
    const canvasBounds = isMobile ? gl.domElement.getBoundingClientRect() : null;
    const width = isMobile
      ? canvasBounds?.width || size.width || window.innerWidth
      : window.innerWidth;
    const height = isMobile
      ? canvasBounds?.height || size.height || window.innerHeight
      : window.innerHeight;
    const viewportLeft = canvasBounds?.left ?? 0;
    const viewportTop = canvasBounds?.top ?? 0;
    const visualViewport = isMobile ? window.visualViewport : null;
    const visibleViewportTop = Math.max(
      viewportTop,
      visualViewport?.offsetTop ?? viewportTop,
      isMobile
        ? (document
            .querySelector<HTMLElement>(".site-header")
            ?.getBoundingClientRect().bottom ?? 0)
        : 60,
    );
    const visibleViewportBottom = Math.min(
      viewportTop + height,
      visualViewport
        ? visualViewport.offsetTop + visualViewport.height
        : viewportTop + height,
    );
    let targetBounds: DOMRect | null = null;
    let targetVisibleBounds: {
      top: number;
      bottom: number;
      left: number;
      right: number;
    } | null = null;
    let targetMode = "";
    let largestVisibleArea = 0;

    for (const dock of document.querySelectorAll<HTMLElement>(
      "[data-robot-dock]",
    )) {
      const bounds = dock.getBoundingClientRect();
      const visibleBounds = {
        top: Math.max(
          bounds.top,
          isMobile ? visibleViewportTop : 60,
        ),
        bottom: Math.min(
          bounds.bottom,
          isMobile ? visibleViewportBottom : height,
        ),
        left: Math.max(bounds.left, viewportLeft),
        right: Math.min(bounds.right, viewportLeft + width),
      };
      const visibleWidth = visibleBounds.right - visibleBounds.left;
      const visibleHeight = visibleBounds.bottom - visibleBounds.top;
      const area = Math.max(visibleWidth, 0) * Math.max(visibleHeight, 0);
      if (
        area > largestVisibleArea &&
        visibleWidth > bounds.width * 0.35 &&
        visibleHeight > Math.min(bounds.height * 0.2, 96)
      ) {
        largestVisibleArea = area;
        targetBounds = bounds;
        targetVisibleBounds = visibleBounds;
        targetMode = dock.dataset.mode ?? "";
      }
    }

    if (!targetBounds) {
      if (isMobile) {
        group.scale.setScalar(0);
        group.visible = false;
        return;
      }
      group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, 0.001, 12, dt));
      group.visible = group.scale.x > 0.002;
      return;
    }

    group.visible = true;
    const worldPerPixel = viewport.height / height;
    const visibleBounds = targetVisibleBounds;
    if (!visibleBounds) return;
    const visibleWidth = visibleBounds.right - visibleBounds.left;
    const visibleHeight = visibleBounds.bottom - visibleBounds.top;
    const centerX = visibleBounds.left + visibleWidth / 2;
    const centerY = visibleBounds.top + visibleHeight / 2;
    const drag = stageState.robotDrag;
    const targetX =
      (centerX - (viewportLeft + width / 2)) * worldPerPixel +
      (isMobile ? 0 : drag.offsetX);
    const targetY =
      (height / 2 - (centerY - viewportTop)) * worldPerPixel +
      (isMobile ? 0 : drag.offsetY) +
      (isMobile ? 0 : Math.sin(time * 2) * 0.05);
    const targetScale = isMobile
      ? Math.min(visibleHeight * 0.58, visibleWidth * 0.58) * worldPerPixel
      : Math.min(visibleHeight * 0.82, visibleWidth * 1.05) * worldPerPixel;

    if (isMobile) {
      group.position.set(targetX, targetY, 0);
      group.scale.setScalar(
        Math.min(
          THREE.MathUtils.damp(group.scale.x, targetScale, 10, dt),
          targetScale,
        ),
      );
    } else {
      group.position.x = THREE.MathUtils.damp(
        group.position.x,
        targetX,
        10,
        dt,
      );
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        targetY,
        12,
        dt,
      );
      group.position.z = THREE.MathUtils.damp(group.position.z, 0, 8, dt);
      group.scale.setScalar(
        THREE.MathUtils.damp(group.scale.x, targetScale, 10, dt),
      );
    }

    const yaw = scrollState.pointerX * 0.35;
    const spinDuration = 1.6;
    let actionSpin = 0;
    if (spinStartRef.current !== null) {
      const elapsed = (performance.now() - spinStartRef.current) / 1000;
      if (elapsed < spinDuration) {
        actionSpin = Math.min(elapsed / spinDuration, 1) * Math.PI * 2;
      } else {
        spinStartRef.current = null;
      }
    }
    let barrelRoll = 0;
    if (barrelRollStartRef.current !== null) {
      const elapsed = (performance.now() - barrelRollStartRef.current) / 1000;
      if (elapsed < 0.85) {
        barrelRoll = (elapsed / 0.85) * Math.PI * 2;
      } else {
        barrelRollStartRef.current = null;
      }
    }

    const spinInSection =
      targetMode === "spin" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (spinStartRef.current !== null) {
      group.rotation.y = yaw + actionSpin;
    } else {
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        yaw + (spinInSection ? Math.sin(time * 0.7) * 0.9 : 0),
        8,
        dt,
      );
    }
    if (targetMode === "flip") {
      const flipPhase = time % ABOUT_FLIP_INTERVAL_SECONDS;
      if (flipPhase < ABOUT_FLIP_DURATION_SECONDS) {
        const progress = flipPhase / ABOUT_FLIP_DURATION_SECONDS;
        const easedProgress = progress * progress * (3 - 2 * progress);
        group.rotation.x = easedProgress * Math.PI * 2;
      } else {
        group.rotation.x = 0;
      }
    } else {
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0, 7, dt);
    }
    group.rotation.z = THREE.MathUtils.damp(
      group.rotation.z,
      barrelRoll,
      7,
      dt,
    );

    const manifesto = document.getElementById("manifesto");
    let scrubAmount = 0;
    if (
      targetMode === "scrub" &&
      manifesto &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const bounds = manifesto.getBoundingClientRect();
      const progress = THREE.MathUtils.clamp(
        -bounds.top / Math.max(bounds.height - height, 1),
        0,
        1,
      );
      scrubAmount = Math.sin(progress * Math.PI) * 1.1;
    }

    const targetBreakAmount =
      targetMode === "scrub" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? scrubAmount
        : stageState.robotBroken
          ? 1
          : 0;
    const breakAmount = THREE.MathUtils.damp(
      breakAmountRef.current,
      targetBreakAmount,
      8,
      dt,
    );
    breakAmountRef.current = breakAmount;
    const waving =
      performance.now() < waveUntilRef.current || targetMode === "wave";
    const cheering =
      targetMode === "cheer" || performance.now() < cheerUntilRef.current;

    for (const part of robot.parts) {
      part.pivot.position
        .copy(part.home)
        .addScaledVector(part.direction, breakAmount * (isMobile ? 0.25 : 1));
      part.pivot.rotation.set(0, breakAmount * part.direction.x * 3, 0);

      if (part.pivot.name.endsWith("_Head")) {
        part.pivot.rotation.x = scrollState.pointerY * 0.2;
        part.pivot.rotation.y =
          breakAmount * part.direction.x * 3 + scrollState.pointerX * 0.4;
        part.pivot.rotation.z =
          targetMode === "tilt" ? Math.sin(time) * 0.2 : 0;
      }

      let armAngle = 0;
      if (
        part.pivot.name.includes("LeftArm") ||
        part.pivot.name.includes("RightArm")
      ) {
        if (cheering) {
          armAngle = part.side * (2.5 + Math.sin(time * 10) * 0.25);
        } else if (waving && part.side > 0) {
          armAngle = 2.3 + Math.sin(time * 8) * 0.65;
        }
      }
      if (cheering || (waving && part.side > 0)) {
        part.pivot.rotation.z = armAngle;
      } else {
        part.pivot.rotation.z = THREE.MathUtils.damp(
          part.pivot.rotation.z,
          armAngle,
          12,
          dt,
        );
      }
    }

    ringsRef.current?.children.forEach((ring, index) => {
      ring.rotation.z = time * (index % 2 === 0 ? 1 : -1) * (0.4 + index * 0.3);
    });
  });

  return (
    <group ref={groupRef}>
      <primitive object={robot.root} />
      <group
        ref={ringsRef}
        position={[0, -0.52, 0]}
        rotation={[Math.PI / 2, 0, 0.18]}
      >
        {[0.42, 0.55, 0.7].map((radius, index) => (
          <mesh
            key={radius}
            rotation={[0, 0, index % 2 === 0 ? 0 : Math.PI / 2]}
          >
            <torusGeometry
              args={[radius, index % 2 === 0 ? 0.004 : 0.008, 6, 90]}
            />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#8b231d" : "#1b1712"}
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

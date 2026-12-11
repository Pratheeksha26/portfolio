import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { GraphicsTier } from "@/lib/3d";
import { scrollState } from "@/lib/scrollState";

const SECTION_IDS = [
  "home",
  "about",
  "manifesto",
  "projects",
  "experience",
  "skills",
  "education",
  "hackathons",
  "certificates",
  "contact",
];
const EMPHASIZED_SECTIONS = new Set([
  "education",
  "hackathons",
  "certificates",
]);

function createShape(section: string, count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const randomOffset = () => Math.random() - 0.5;

  for (let index = 0; index < count; index += 1) {
    const u = (index + 0.5) / count;
    const angle = index * goldenAngle;
    const y = 1 - 2 * u;
    const radius = Math.sqrt(Math.max(1 - y * y, 0));
    let x = 0;
    let shapeY = 0;
    let z = 0;

    switch (section) {
      case "home": {
        const ringAngle = Math.random() * Math.PI * 2;
        const depthAngle = Math.random() * Math.PI * 2;
        const ringRadius = 2.5 + Math.cos(depthAngle) * 0.25;
        x = Math.cos(ringAngle) * ringRadius;
        shapeY = Math.sin(ringAngle) * ringRadius;
        z = Math.sin(depthAngle) * 0.25 - 1;
        break;
      }
      case "about": {
        const sphereRadius = 2.1;
        x = Math.cos(angle) * radius * sphereRadius;
        shapeY = y * sphereRadius;
        z = Math.sin(angle) * radius * sphereRadius;
        const distortion = 1 + 0.18 * Math.sin(x * 5) * Math.sin(shapeY * 5);
        x *= distortion;
        shapeY *= distortion;
        z *= distortion;
        break;
      }
      case "skills": {
        const sphereRadius = 2.6;
        x = Math.cos(angle) * radius * sphereRadius;
        shapeY = y * sphereRadius;
        z = Math.sin(angle) * radius * sphereRadius;
        break;
      }
      case "manifesto":
        x = randomOffset() * 11;
        shapeY = randomOffset() * 7;
        z = randomOffset() * 5;
        break;
      case "projects": {
        const columns = Math.ceil(Math.sqrt(count));
        x = ((index % columns) / columns - 0.5) * 14;
        z = (Math.floor(index / columns) / columns - 0.5) * 8;
        shapeY = -2.4 + Math.sin(x * 1.2) * Math.cos(z * 1.5) * 0.6;
        break;
      }
      case "experience": {
        const spiralAngle = u * Math.PI * 8 + (index % 2) * Math.PI;
        const spiralRadius = index % 9 ? 1.7 : 1.7 * Math.random();
        x = Math.cos(spiralAngle) * spiralRadius;
        shapeY = (u - 0.5) * 6;
        z = Math.sin(spiralAngle) * spiralRadius;
        break;
      }
      case "education": {
        const cube = [
          randomOffset() * 3.6,
          randomOffset() * 3.6,
          randomOffset() * 3.6,
        ];
        cube[Math.floor(Math.random() * 3)] = Math.random() < 0.5 ? 1.8 : -1.8;
        [x, shapeY, z] = cube;
        break;
      }
      case "hackathons": {
        const firstAngle = u * Math.PI * 6;
        const secondAngle = u * Math.PI * 14;
        const torusRadius = 2.6 + Math.cos(secondAngle);
        x = Math.cos(firstAngle) * torusRadius + randomOffset() * 0.2;
        shapeY = Math.sin(secondAngle) + randomOffset() * 0.2;
        z = Math.sin(firstAngle) * torusRadius;
        break;
      }
      case "certificates": {
        const spiralRadius = Math.sqrt(u) * 5;
        const spiralAngle =
          spiralRadius * 1.7 + ((index % 3) * (Math.PI * 2)) / 3;
        x = Math.cos(spiralAngle) * spiralRadius + randomOffset() * 0.4;
        shapeY =
          Math.sin(spiralAngle) * spiralRadius * 0.45 + randomOffset() * 0.3;
        z = Math.sin(spiralAngle) * spiralRadius * 0.5;
        break;
      }
      case "contact": {
        const heartAngle = Math.random() * Math.PI * 2;
        const scale = 0.15 * (0.4 + 0.6 * Math.sqrt(Math.random()));
        x = 16 * Math.sin(heartAngle) ** 3 * scale;
        shapeY =
          (13 * Math.cos(heartAngle) -
            5 * Math.cos(2 * heartAngle) -
            2 * Math.cos(3 * heartAngle) -
            Math.cos(4 * heartAngle)) *
          scale;
        z = randomOffset() * 0.6 - 1;
        break;
      }
      default:
        x = Math.cos(angle) * 2;
        shapeY = Math.sin(angle) * 2;
        z = randomOffset();
    }

    const offset = index * 3;
    positions[offset] = x;
    positions[offset + 1] = shapeY;
    positions[offset + 2] = z;
  }

  return positions;
}

interface MorphingFieldProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function MorphingField({ tier }: MorphingFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const count = tier === "full" ? 4500 : 1800;

  const { geometry, material, targets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const targets = SECTION_IDS.map((section) => createShape(section, count));
    const primary = new THREE.Color("#8fa8e8");
    const highlight = new THREE.Color("#c9d6ff");
    const muted = new THREE.Color("#5c6fa8");

    for (let index = 0; index < count; index += 1) {
      const offset = index * 3;
      positions[offset] = (Math.random() - 0.5) * 20;
      positions[offset + 1] = (Math.random() - 0.5) * 14;
      positions[offset + 2] = (Math.random() - 0.5) * 8;
      const color =
        index % 7 === 0 ? muted : index % 2 === 0 ? highlight : primary;
      colors[offset] = color.r;
      colors[offset + 1] = color.g;
      colors[offset + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: tier === "full" ? 0.042 : 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry, material, targets };
  }, [count, tier]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    const midpoint = window.innerHeight * 0.5;
    let activeIndex = 0;
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-portfolio-section]",
    );
    sections.forEach((section, index) => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top <= midpoint && bounds.bottom > midpoint) {
        activeIndex = Math.min(index, targets.length - 1);
      }
    });

    const position = geometry.getAttribute("position") as THREE.BufferAttribute;
    const current = position.array as Float32Array;
    const target = targets[activeIndex];
    const mix = Math.min(delta * 2.7, 1);
    for (let index = 0; index < current.length; index += 1) {
      current[index] += (target[index] - current[index]) * mix;
    }
    position.needsUpdate = true;
    const activeSection = SECTION_IDS[activeIndex];
    const pointerX = scrollState.pointerX;
    const pointerY = scrollState.pointerY;
    const isFlat =
      SECTION_IDS[activeIndex] === "manifesto" ||
      SECTION_IDS[activeIndex] === "projects";
    let robotCenterX = 0;
    let hasVisibleDock = false;
    const activeDock =
      sections[activeIndex]?.querySelector<HTMLElement>("[data-robot-dock]");
    if (activeDock) {
      const bounds = activeDock.getBoundingClientRect();
      hasVisibleDock =
        bounds.width > 0 &&
        bounds.height > 0 &&
        bounds.top < window.innerHeight * 0.75 &&
        bounds.bottom > 0;
      if (hasVisibleDock) {
        robotCenterX =
          ((bounds.left + bounds.width / 2) / window.innerWidth) * 2 - 1;
      }
    }
    points.position.x = THREE.MathUtils.damp(
      points.position.x,
      hasVisibleDock && !isFlat ? robotCenterX * (viewport.width / 2) : 0,
      3,
      delta,
    );
    const emphasized = EMPHASIZED_SECTIONS.has(activeSection);
    points.scale.setScalar(
      THREE.MathUtils.damp(
        points.scale.x,
        emphasized ? 1 + Math.sin(state.clock.elapsedTime * 0.65) * 0.025 : 1,
        2,
        delta,
      ),
    );
    if (activeIndex === 0 || activeIndex === SECTION_IDS.length - 1) {
      points.rotation.y = THREE.MathUtils.damp(
        points.rotation.y,
        pointerX * 0.4,
        3,
        delta,
      );
    } else if (isFlat) {
      points.rotation.y = THREE.MathUtils.damp(points.rotation.y, 0, 3, delta);
    } else {
      points.rotation.y += delta * (emphasized ? 0.32 : 0.18);
    }
    points.rotation.x = THREE.MathUtils.damp(
      points.rotation.x,
      pointerY * 0.15,
      3,
      delta,
    );
    material.opacity = THREE.MathUtils.damp(
      material.opacity,
      hasVisibleDock ? 0.9 : emphasized ? 0.68 : 0.4,
      2,
      delta,
    );
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

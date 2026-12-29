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

interface BrainNetwork {
  nodes: [number, number, number][];
  edges: [number, number][];
}

function buildBrainNetwork(nodeCount: number): BrainNetwork {
  const nodes: [number, number, number][] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const cortexCount = Math.floor(nodeCount * 0.76);
  const cerebellumCount = Math.floor(nodeCount * 0.15);
  const stemCount = nodeCount - cortexCount - cerebellumCount;

  // Cerebral hemispheres (with arched inferior base & frontal/occipital profile)
  for (let i = 0; i < cortexCount; i += 1) {
    const side = i % 2 === 0 ? 1 : -1;
    const hemiIndex = Math.floor(i / 2);
    const hemiTotal = Math.max(1, Math.ceil(cortexCount / 2));
    const t = (hemiIndex + 0.5) / hemiTotal;
    const theta = hemiIndex * goldenAngle;

    const ny = 1 - 2 * t;
    const rXZ = Math.sqrt(Math.max(1 - ny * ny, 0));
    const nx = Math.abs(Math.cos(theta)) * rXZ;
    const nz = Math.sin(theta) * rXZ;

    // Frontal taper (+z) and fuller occipital dome (-z)
    const frontalTaper = nz > 0 ? 1 - 0.22 * nz * nz : 1 - 0.08 * nz * nz;
    const inferiorCurve = ny < 0 ? 0.52 + 0.12 * Math.sin(nz * Math.PI) : 1;
    const temporalBulge =
      Math.exp(-Math.pow(ny + 0.24, 2) * 8) *
      Math.exp(-Math.pow(nz - 0.08, 2) * 3.5) *
      Math.max(0, nx - 0.2);

    // Subtle organic surface undulation
    const undulation =
      1 +
      0.045 * Math.sin(nx * 6 + nz * 5) +
      0.035 * Math.cos(ny * 7 - nz * 4);

    const x =
      side * (nx * 1.44 * frontalTaper * undulation + temporalBulge * 0.26 + 0.07);
    const y = (ny * 1.32 * inferiorCurve - temporalBulge * 0.1) * undulation + 0.28;
    const z = nz * 2.02 * undulation;
    nodes.push([x, y, z]);
  }

  // Cerebellum tucked under the occipital lobe
  for (let i = 0; i < cerebellumCount; i += 1) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = (i + 0.5) / cerebellumCount;
    const theta = i * goldenAngle;
    const ny = 1 - 2 * t;
    const r = Math.sqrt(Math.max(1 - ny * ny, 0));
    const nx = Math.cos(theta) * r;
    const nz = Math.sin(theta) * r;

    nodes.push([
      side * 0.38 + nx * 0.54,
      -0.76 + ny * 0.4,
      -0.96 + nz * 0.54,
    ]);
  }

  // Brainstem angled gently downward and forward
  for (let i = 0; i < stemCount; i += 1) {
    const u = (i + 0.5) / Math.max(1, stemCount);
    const theta = i * goldenAngle * 2.4;
    const radius = 0.24 * (1 - u * 0.42);
    nodes.push([
      Math.cos(theta) * radius,
      -0.55 - u * 1.28,
      -0.38 + u * 0.22 + Math.sin(theta) * radius,
    ]);
  }

  // Connect each node to its nearest neighbors to form a crisp plexus wireframe
  const edges: [number, number][] = [];
  const edgeSet = new Set<string>();
  const maxNeighbors = 4;
  const maxDistSq = 0.78 * 0.78;

  for (let i = 0; i < nodes.length; i += 1) {
    const [ax, ay, az] = nodes[i];
    const candidates: { j: number; d2: number }[] = [];
    for (let j = 0; j < nodes.length; j += 1) {
      if (i === j) continue;
      const [bx, by, bz] = nodes[j];
      const dx = ax - bx;
      const dy = ay - by;
      const dz = az - bz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 <= maxDistSq) {
        candidates.push({ j, d2 });
      }
    }
    candidates.sort((a, b) => a.d2 - b.d2);
    const limit = Math.min(maxNeighbors, candidates.length);
    for (let k = 0; k < limit; k += 1) {
      const j = candidates[k].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push([i, j]);
      }
    }
  }

  return { nodes, edges };
}

function createBrainPoint(
  index: number,
  count: number,
  network: BrainNetwork,
): [number, number, number] {
  const { nodes, edges } = network;
  const scale = 1.28;
  const floatingCount = Math.min(64, Math.floor(count * 0.035));
  const nodeClusterSize = 3;
  const nodePointCount = Math.min(nodes.length * nodeClusterSize, Math.floor(count * 0.25));

  // Bright vertex node clusters
  if (index < nodePointCount) {
    const node = nodes[index % nodes.length];
    const clusterIdx = Math.floor(index / nodes.length);
    const jitter = clusterIdx === 0 ? 0 : 0.016;
    return [
      node[0] * scale + (Math.sin(index * 12.9898) * 0.5) * jitter,
      node[1] * scale + (Math.cos(index * 78.233) * 0.5) * jitter,
      node[2] * scale + (Math.sin(index * 37.719) * 0.5) * jitter,
    ];
  }

  // Sparse floating particles around the brain silhouette
  if (index >= count - floatingCount) {
    const theta = index * 2.39996;
    const phi = Math.acos(1 - 2 * (((index - (count - floatingCount)) + 0.5) / floatingCount));
    const r = (2.1 + (index % 7) * 0.16) * scale;
    return [
      Math.sin(phi) * Math.cos(theta) * r * 0.85,
      Math.cos(phi) * r * 0.72 - 0.15 * scale,
      Math.sin(phi) * Math.sin(theta) * r * 1.15,
    ];
  }

  // Dots evenly spaced along each plexus edge so lines are formed through dots
  if (edges.length > 0) {
    const edgePointIndex = index - nodePointCount;
    const totalEdgePoints = count - floatingCount - nodePointCount;
    const pointsPerEdge = Math.max(1, Math.floor(totalEdgePoints / edges.length));
    const edgeIdx = Math.min(edges.length - 1, Math.floor(edgePointIndex / pointsPerEdge));
    const stepInEdge = edgePointIndex % pointsPerEdge;
    const t = (stepInEdge + 0.5) / pointsPerEdge;
    const [aIdx, bIdx] = edges[edgeIdx];
    const a = nodes[aIdx];
    const b = nodes[bIdx];
    return [
      (a[0] + (b[0] - a[0]) * t) * scale,
      (a[1] + (b[1] - a[1]) * t) * scale,
      (a[2] + (b[2] - a[2]) * t) * scale,
    ];
  }

  return [0, 0, 0];
}

function createShape(
  section: string,
  count: number,
  brainNetwork: BrainNetwork,
): Float32Array {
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
        [x, shapeY, z] = createBrainPoint(index, count, brainNetwork);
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
    const brainNetwork = buildBrainNetwork(tier === "full" ? 260 : 150);
    const targets = SECTION_IDS.map((section) =>
      createShape(section, count, brainNetwork),
    );
    const primary = new THREE.Color("#1b1712");
    const highlight = new THREE.Color("#8b231d");
    const muted = new THREE.Color("#6e6252");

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
      size: tier === "full" ? 0.048 : 0.055,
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
      points.rotation.y += delta * (emphasized ? 0.16 : 0.09);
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

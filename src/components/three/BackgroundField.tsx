import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { readCssHslColor, type GraphicsTier } from "@/lib/3d";
import { scrollState } from "@/lib/scrollState";

interface BackgroundFieldProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function BackgroundField({ tier }: BackgroundFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const count = tier === "full" ? 800 : 320;

  const { geometry, basePositions, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const primaryColor = new THREE.Color(
      readCssHslColor("--primary", "#22d3ee"),
    );
    const mutedColor = new THREE.Color("#334155");

    const spreadX = Math.max(viewport.width * 1.45, 16);
    const spreadY = Math.max(viewport.height * 1.5, 12);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * spreadX;
      const y = (Math.random() - 0.5) * spreadY;
      const z = -2.2 - Math.random() * 4.5;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      base[i3] = x;
      base[i3 + 1] = y;
      base[i3 + 2] = z;

      const mix = Math.random() * 0.65;
      const c = mutedColor.clone().lerp(primaryColor, mix);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: tier === "full" ? 0.045 : 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry: geo, basePositions: base, material: mat };
  }, [count, tier, viewport.width, viewport.height]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const t = state.clock.getElapsedTime();
    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    const scrollOffset = scrollState.progress * 3.2;
    const pointerWorldX = scrollState.pointerX * (viewport.width * 0.5);
    const pointerWorldY = scrollState.pointerY * (viewport.height * 0.5);
    const usePointer = tier === "full";

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      let x = bx + Math.sin(t * 0.18 + i * 0.13) * 0.08;
      // Wrap Y gently for continuous parallax across scroll
      const rawY = by + scrollOffset * (0.35 + (bz + 6.7) * 0.08);
      const wrapH = Math.max(viewport.height * 1.5, 12);
      let y = ((((rawY + wrapH * 0.5) % wrapH) + wrapH) % wrapH) - wrapH * 0.5;

      if (usePointer) {
        const dx = x - pointerWorldX;
        const dy = y - pointerWorldY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 3.2 && distSq > 0.001) {
          const force = (1 - distSq / 3.2) * 0.22;
          x += dx * force;
          y += dy * force;
        }
      }

      arr[i3] = x;
      arr[i3 + 1] = y;
    }

    posAttr.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
